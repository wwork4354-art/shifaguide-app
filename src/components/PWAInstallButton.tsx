import { useState } from 'react';
import { Download, X, Share, MoreVertical, Monitor, CheckCircle2 } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/health';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'primary' | 'secondary';
  showInstalledBadge?: boolean;
}

export function PWAInstallButton({
  lang,
  variant = 'secondary',
  showInstalledBadge = false,
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (!showInstalledBadge) return null;
    return (
      <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14532D]">
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        <span>{lang === 'ur' ? 'App Installed hai' : 'App Installed'}</span>
      </div>
    );
  }

  const handleClick = async () => {
    if (isInstallable) {
      const result = await install();
      if (result === 'unavailable') {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#114424] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : 'inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#14532D] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{lang === 'ur' ? 'App Install Karein' : 'Install App'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E19]/50 backdrop-blur-[2px] no-print"
          onClick={() => setShowGuide(false)}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ur' ? 'ShifaGuide App Install Karne ka Tariqa' : 'Install ShifaGuide App'}
        >
          <div
            className="w-full max-w-md bg-white border border-[#D6DDD6] rounded-lg shadow-xl p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="ShifaGuide icon"
                  className="w-12 h-12 rounded-lg shrink-0"
                />
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#161E19]">
                    {lang === 'ur' ? 'ShifaGuide App Install Karein' : 'Install ShifaGuide App'}
                  </h3>
                  <p className="text-xs text-[#526056]">
                    {lang === 'ur'
                      ? 'Mobile aur Computer par bilkul asal App ki tarah chalayein'
                      : 'Runs like a native app on phone and desktop with offline access'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close"
                className="p-1.5 text-[#526056] hover:text-[#161E19] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#26322B] border-t border-[#E6EBE6] pt-4">
              {isIOS ? (
                <div className="space-y-2">
                  <p className="font-semibold text-[#14532D] flex items-center gap-2">
                    <Share className="w-4 h-4" aria-hidden="true" />
                    <span>iPhone / iPad (Safari)</span>
                  </p>
                  <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                    <li>
                      {lang === 'ur'
                        ? 'Safari ke neechay Share button dabayein.'
                        : 'Tap the Share icon in the Safari toolbar.'}
                    </li>
                    <li>
                      {lang === 'ur'
                        ? 'Scroll kar ke "Add to Home Screen" chunein.'
                        : 'Scroll down and tap "Add to Home Screen".'}
                    </li>
                    <li>
                      {lang === 'ur'
                        ? 'Upar "Add" dabayein — ShifaGuide icon home screen par aa jayega.'
                        : 'Tap "Add" — ShifaGuide will launch like a native app.'}
                    </li>
                  </ol>
                </div>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <p className="font-semibold text-[#14532D] flex items-center gap-2">
                      <MoreVertical className="w-4 h-4" aria-hidden="true" />
                      <span>Android (Chrome)</span>
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#46544B]">
                      {lang === 'ur'
                        ? 'Chrome ke upar 3 dots (⋮) menu kholein aur "Install app" ya "Add to Home screen" dabayein.'
                        : 'Open the three-dot menu (⋮) in Chrome and select "Install app" or "Add to Home screen".'}
                    </p>
                  </div>

                  <div className="space-y-1.5 border-t border-[#EEF1EE] pt-3">
                    <p className="font-semibold text-[#1E3A8A] flex items-center gap-2">
                      <Monitor className="w-4 h-4" aria-hidden="true" />
                      <span>Computer (Chrome / Edge)</span>
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#46544B]">
                      {lang === 'ur'
                        ? 'Browser ke address bar ke daayein taraf chhota Install icon dabayein ya Menu → "Install ShifaGuide" chunein.'
                        : 'Click the Install icon inside the address bar or open Menu → "Install ShifaGuide".'}
                    </p>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full py-2.5 text-sm font-medium text-white bg-[#14532D] hover:bg-[#114424] rounded-md transition-colors cursor-pointer"
            >
              {lang === 'ur' ? 'Samajh Aa Gaya' : 'Got It'}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
