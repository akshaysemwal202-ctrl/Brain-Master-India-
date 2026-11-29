import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Info,
  Share,
  Smartphone,
  PlusSquare,
  MoreVertical,
} from 'lucide-react';
import {
  APK_DEFAULT_FILENAME,
  APK_DEFAULT_VERSION,
  checkApkAvailability,
  type ApkReleaseInfo,
} from '../utils/apkDownload';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { soundEngine } from '../utils/sound';

const AndroidIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M7.53 5.47 6.1 3.01a.6.6 0 1 1 1.04-.6l1.46 2.52a7.77 7.77 0 0 1 6.8 0l1.46-2.52a.6.6 0 1 1 1.04.6l-1.43 2.46A7.35 7.35 0 0 1 20 11.4H4a7.35 7.35 0 0 1 3.53-5.93ZM9.25 9.1a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm5.5 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8ZM4.5 12.6h15v5.1A2.3 2.3 0 0 1 17.2 20H16v2.1a1.2 1.2 0 1 1-2.4 0V20h-3.2v2.1a1.2 1.2 0 1 1-2.4 0V20H6.8a2.3 2.3 0 0 1-2.3-2.3v-5.1ZM2.2 12.6a1.2 1.2 0 0 1 1.2 1.2v3.8a1.2 1.2 0 1 1-2.4 0v-3.8a1.2 1.2 0 0 1 1.2-1.2Zm19.6 0a1.2 1.2 0 0 1 1.2 1.2v3.8a1.2 1.2 0 1 1-2.4 0v-3.8a1.2 1.2 0 0 1 1.2-1.2Z" />
  </svg>
);

export const AndroidDownloadCard: React.FC = () => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isAndroid,
    unavailableReason,
    installGame,
  } = usePWAInstall();

  const [apkInfo, setApkInfo] = useState<ApkReleaseInfo>({
    available: false,
    checking: true,
    downloadUrl: '',
    fileName: APK_DEFAULT_FILENAME,
    version: APK_DEFAULT_VERSION,
    sizeLabel: '',
    minAndroid: 'Android 8.0+',
    isExternalUrl: false,
  });

  const [showInstructions, setShowInstructions] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'info';
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    checkApkAvailability().then((info) => {
      if (active) setApkInfo(info);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleInstallClick = async () => {
    soundEngine.playTap();

    if (isInstalled) {
      setFeedback({
        tone: 'success',
        text: 'Brain Master India is already installed on this device and ready to play offline.',
      });
      return;
    }

    if (isIOS) {
      setShowInstructions(true);
      setFeedback(null);
      return;
    }

    if (isInstallable) {
      const outcome = await installGame();
      if (outcome === 'accepted') {
        soundEngine.playSuccess();
        setShowInstructions(false);
        setFeedback({
          tone: 'success',
          text: 'Brain Master India has been installed! Launch it anytime from your home screen.',
        });
      } else if (outcome === 'dismissed') {
        setFeedback({
          tone: 'info',
          text: 'Install prompt was closed. Tap Install Game again whenever you are ready.',
        });
      } else {
        setShowInstructions(true);
        setFeedback({
          tone: 'info',
          text: unavailableReason,
        });
      }
      return;
    }

    // Automatic prompt is unavailable — explain the exact real reason
    setShowInstructions(true);
    setFeedback({
      tone: 'info',
      text: unavailableReason,
    });
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#DCFCE7] via-[#ECFDF5] to-[#D1FAE5] border-[2.5px] border-[#231B2E] shadow-[0_4px_0_#231B2E] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#166534]">
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>Install Brain Master India</span>
        </div>
        <div className="text-xs font-bold text-[#231B2E]">
          {isInstalled
            ? 'Installed · Offline Ready'
            : isInstallable
            ? 'Ready to Install · Offline App'
            : isIOS
            ? 'iPhone · Safari Home Screen'
            : 'Android & Desktop Web App'}
        </div>
      </div>

      {isInstalled ? (
        <div className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-white border-2 border-[#231B2E] text-[#166534] font-display font-bold text-base flex items-center justify-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
          <span>Installed on This Device</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className="cartoon-btn w-full min-h-[56px] px-5 py-3.5 rounded-2xl bg-[#22C55E] hover:bg-[#16A34A] text-[#231B2E] font-display font-bold text-lg sm:text-xl flex items-center justify-center gap-3 cursor-pointer select-none whitespace-nowrap"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border-2 border-[#231B2E] text-[#15803D] shrink-0">
            {isIOS ? <Share className="w-5 h-5" /> : <AndroidIcon className="w-5 h-5" />}
          </span>
          <span className="tracking-tight">Install Game</span>
          <Download className="w-5 h-5 shrink-0 stroke-[2.75]" />
        </button>
      )}

      {/* Optional direct APK link ONLY when a verified APK binary/URL is actually configured */}
      {apkInfo.available && apkInfo.downloadUrl && (
        <a
          href={apkInfo.downloadUrl}
          download={apkInfo.isExternalUrl ? undefined : apkInfo.fileName}
          rel="noopener noreferrer"
          onClick={() => soundEngine.playSuccess()}
          className="cartoon-btn w-full h-11 px-4 rounded-xl bg-white hover:bg-[#F0FDF4] text-[#166534] font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <AndroidIcon className="w-4 h-4 shrink-0" />
          <span>
            Download Android APK ({apkInfo.version} · {apkInfo.sizeLabel})
          </span>
        </a>
      )}

      {/* Always-visible iPhone Safari quick guide OR expanded guide on tap */}
      {(isIOS || showInstructions) && !isInstalled && (
        <div className="rounded-xl bg-white border-2 border-[#231B2E] p-3.5 space-y-2 text-xs text-[#231B2E] animate-pop">
          {isIOS ? (
            <>
              <div className="font-display font-bold text-sm text-[#166534]">
                Install on iPhone / iPad (Safari):
              </div>
              <ol className="space-y-1.5 font-semibold text-[#3C314B]">
                <li className="flex items-center gap-2">
                  <Share className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <span>
                    1. Tap the <strong>Share</strong> button in Safari’s toolbar.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <PlusSquare className="w-4 h-4 text-[#16A34A] shrink-0" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />
                  <span>
                    3. Tap <strong>Add</strong> in the top-right corner to install Brain Master India.
                  </span>
                </li>
              </ol>
            </>
          ) : (
            <>
              <div className="flex items-start gap-2 font-semibold text-[#3C314B] leading-relaxed">
                <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                <span>{feedback?.text || unavailableReason}</span>
              </div>
              {isAndroid && (
                <div className="pt-1.5 border-t border-[#E2E8F0] flex items-center gap-2 font-semibold text-[#166534]">
                  <MoreVertical className="w-4 h-4 shrink-0" />
                  <span>
                    Android Chrome shortcut: Tap <strong>⋮ Menu</strong> →{' '}
                    <strong>Install app</strong> (or <strong>Add to Home screen</strong>).
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Status feedback for accepted / dismissed install prompt */}
      {feedback && !showInstructions && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-white border-2 border-[#231B2E] px-3 py-2 text-xs font-semibold text-[#231B2E] flex items-start gap-2 animate-pop"
        >
          {feedback.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
          ) : (
            <Info className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 flex-wrap text-xs font-semibold text-[#166534]">
        <span>Full-screen app icon · Plays offline</span>
        <span>550 Levels · Zero ads</span>
      </div>
    </div>
  );
};
