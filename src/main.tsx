import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __bmiDeferredInstallPrompt?: BeforeInstallPromptEvent | null;
    __bmiSwState?: 'registering' | 'active' | 'unsupported' | 'failed';
    __bmiSwError?: string | null;
  }
}

// Capture beforeinstallprompt immediately before React mounts so early events are never missed
if (typeof window !== 'undefined') {
  window.__bmiDeferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    window.__bmiDeferredInstallPrompt = e as BeforeInstallPromptEvent;
    window.dispatchEvent(new CustomEvent('bmi-install-prompt-ready'));
  });
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class GameErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF6EC] text-[#231B2E] flex items-center justify-center p-6">
          <div className="max-w-sm w-full bg-white rounded-3xl border-[2.5px] border-[#231B2E] shadow-[0_5px_0_#231B2E] p-6 text-center">
            <h1 className="font-display font-bold text-2xl mb-2">Brain Master India</h1>
            <p className="text-sm text-[#574B66] mb-4">
              Something went wrong while loading the game. Tap below to reload cleanly.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cartoon-btn px-5 py-3 rounded-2xl bg-[#FF8C24] text-[#231B2E] font-display font-bold text-base cursor-pointer"
            >
              Reload Game
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <GameErrorBoundary>
      <App />
    </GameErrorBoundary>
  );
}

// Register offline Service Worker and broadcast readiness state
if (typeof window !== 'undefined') {
  if ('serviceWorker' in navigator) {
    window.__bmiSwState = 'registering';
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then(() => {
          window.__bmiSwState = 'active';
          window.__bmiSwError = null;
          window.dispatchEvent(new CustomEvent('bmi-sw-state-change'));
        })
        .catch((err: unknown) => {
          window.__bmiSwState = 'failed';
          window.__bmiSwError = err instanceof Error ? err.message : 'Service worker blocked';
          window.dispatchEvent(new CustomEvent('bmi-sw-state-change'));
        });
    });
  } else {
    window.__bmiSwState = 'unsupported';
  }
}
