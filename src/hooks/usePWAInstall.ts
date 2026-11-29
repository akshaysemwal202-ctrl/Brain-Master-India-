import { useEffect, useState } from 'react';
import type { BeforeInstallPromptEvent } from '../main';

export type SwState = 'registering' | 'active' | 'unsupported' | 'failed';

export interface PWAInstallState {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInIframe: boolean;
  isSecure: boolean;
  swState: SwState;
  unavailableReason: string;
  installGame: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

function computeUnavailableReason(params: {
  isInstalled: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInIframe: boolean;
  isSecure: boolean;
  swState: SwState;
  userAgent: string;
}): string {
  const { isInstalled, isIOS, isAndroid, isInIframe, isSecure, swState, userAgent } = params;

  if (isInstalled) {
    return 'Brain Master India is already installed on this device.';
  }
  if (isInIframe) {
    return 'Browser app installation is disabled inside an embedded preview frame. Open this game directly in a full Chrome (Android) or Safari (iPhone) browser tab to install it.';
  }
  if (!isSecure) {
    return 'App installation requires a secure HTTPS connection (or localhost). Open the game over HTTPS to install.';
  }
  if (isIOS) {
    return 'iPhone and iPad browsers do not show an automatic install button. In Safari, tap Share → Add to Home Screen → Add.';
  }
  if (swState === 'unsupported') {
    return 'Your current browser does not support Service Workers required for offline app installation. Open this game in Chrome or Edge to install.';
  }
  if (swState === 'failed') {
    return 'Offline app registration was blocked by your browser (for example, private/incognito mode or restricted cookies). Open in a regular Chrome or Edge tab to install.';
  }

  const isFirefox = userAgent.includes('firefox');
  const isSafariDesktop =
    userAgent.includes('safari') && !userAgent.includes('chrome') && !userAgent.includes('crios') && !userAgent.includes('edg');

  if (isFirefox) {
    return 'Firefox does not support one-tap PWA install prompts on this device. Open this game in Chrome or Edge to install, or use your browser menu to add it to your Home Screen.';
  }
  if (isSafariDesktop) {
    return 'Safari on macOS uses File → Add to Dock instead of an automatic install prompt. On iPhone, use Share → Add to Home Screen.';
  }
  if (isAndroid) {
    return 'Your Android browser has not shown the automatic install banner yet (this happens in in-app browsers, Incognito mode, or if previously dismissed). Open in Chrome and tap the ⋮ menu → Install app (or Add to Home screen).';
  }

  return 'Your browser has not triggered the automatic install prompt yet (for example, Incognito mode, already installed, or unsupported browser). Look for the Install icon in Chrome/Edge’s address bar or open in a regular Chrome tab.';
}

export function usePWAInstall(): PWAInstallState {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() =>
    typeof window !== 'undefined' ? window.__bmiDeferredInstallPrompt || null : null
  );
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [isInIframe, setIsInIframe] = useState(false);
  const [isSecure, setIsSecure] = useState(true);
  const [swState, setSwState] = useState<SwState>(() =>
    typeof window !== 'undefined' && window.__bmiSwState ? window.__bmiSwState : 'registering'
  );
  const [userAgent, setUserAgent] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ua = window.navigator.userAgent.toLowerCase();
    setUserAgent(ua);
    setIsIOS(/iphone|ipad|ipod/.test(ua));
    setIsAndroid(/android/.test(ua));
    setIsSecure(window.isSecureContext !== false);

    try {
      setIsInIframe(window.self !== window.top);
    } catch {
      setIsInIframe(true);
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const checkStandalone = () => {
      const standalone =
        mediaQuery.matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsInstalled(standalone);
    };
    checkStandalone();

    // Sync any prompt captured before mount
    if (window.__bmiDeferredInstallPrompt) {
      setDeferredPrompt(window.__bmiDeferredInstallPrompt);
    }

    // Check existing service worker controller
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (reg?.active || reg?.installing || reg?.waiting) {
          setSwState('active');
        }
      }).catch(() => {
        // Keep existing tracked state
      });
    } else {
      setSwState('unsupported');
    }

    const handleEarlyCaptured = () => {
      if (window.__bmiDeferredInstallPrompt) {
        setDeferredPrompt(window.__bmiDeferredInstallPrompt);
      }
    };

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__bmiDeferredInstallPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handleAppInstalled = () => {
      window.__bmiDeferredInstallPrompt = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
    };

    const handleSwChange = () => {
      if (window.__bmiSwState) {
        setSwState(window.__bmiSwState);
      }
    };

    window.addEventListener('bmi-install-prompt-ready', handleEarlyCaptured);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('bmi-sw-state-change', handleSwChange);
    mediaQuery.addEventListener?.('change', checkStandalone);

    return () => {
      window.removeEventListener('bmi-install-prompt-ready', handleEarlyCaptured);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('bmi-sw-state-change', handleSwChange);
      mediaQuery.removeEventListener?.('change', checkStandalone);
    };
  }, []);

  const installGame = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = deferredPrompt || window.__bmiDeferredInstallPrompt || null;
    if (!promptEvent) {
      return 'unavailable';
    }
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      window.__bmiDeferredInstallPrompt = null;
      setDeferredPrompt(null);
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      return 'unavailable';
    }
  };

  const unavailableReason = computeUnavailableReason({
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    isSecure,
    swState,
    userAgent,
  });

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isAndroid,
    isInIframe,
    isSecure,
    swState,
    unavailableReason,
    installGame,
  };
}
