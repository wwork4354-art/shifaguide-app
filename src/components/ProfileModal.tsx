import { useEffect } from 'react';
import { X, Bookmark, Languages, ShieldCheck, Mic } from 'lucide-react';
import { Language } from '../types/health';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileModalProps {
  open: boolean;
  lang: Language;
  savedCount: number;
  totalDesi: number;
  totalAngrezi: number;
  onClose: () => void;
  onOpenSaved: () => void;
  onToggleLang: () => void;
  onOpenAi: () => void;
}

export function ProfileModal({
  open,
  lang,
  savedCount,
  totalDesi,
  totalAngrezi,
  onClose,
  onOpenSaved,
  onToggleLang,
  onOpenAi,
}: ProfileModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#161E19]/50 backdrop-blur-[2px] no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div
        className="w-full max-w-md bg-white border border-[#D4DBD4] rounded-lg shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4E9E4] flex items-center justify-between gap-4">
          <h2 className="font-serif text-lg font-semibold text-[#161E19]">
            {lang === 'ur' ? 'Profile & App' : 'Profile & App'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="p-2 rounded-md text-[#526056] hover:text-[#161E19] hover:bg-[#F2F4F2] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Identity Block */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#14532D] text-[#F8F9F8] flex items-center justify-center font-serif text-2xl font-semibold shrink-0 select-none">
              SJ
            </div>
            <div className="min-w-0">
              <h3
                id="profile-modal-title"
                className="font-serif text-2xl font-semibold text-[#161E19] truncate"
              >
                Salman Jatt
              </h3>
              <p className="text-xs sm:text-sm text-[#526056]">
                {lang === 'ur'
                  ? 'ShifaGuide · Founder & Health Guide Profile'
                  : 'ShifaGuide · Founder & Health Guide Profile'}
              </p>
            </div>
          </div>

          <p className="text-sm text-[#46544B] leading-relaxed border-t border-b border-[#ECEFEC] py-4">
            {lang === 'ur'
              ? 'Yeh website aur app mard, khawateen, bachon aur bazurgon ke liye asli Desi elaaj aur sahi Angrezi dawaiyon ki mehfooz rehnumai ke liye banayi gayi hai.'
              : 'Created to provide authentic Desi home remedies and clear, safe modern medicine guidance for men, women, children, and older adults.'}
          </p>

          {/* Compact stats */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-[#F8F9F8] border border-[#E2E7E2] rounded-md py-3">
              <p className="font-serif text-xl font-semibold text-[#14532D] tabular-nums">
                {totalDesi}
              </p>
              <p className="text-[11px] text-[#526056]">Desi</p>
            </div>
            <div className="bg-[#F8F9F8] border border-[#E2E7E2] rounded-md py-3">
              <p className="font-serif text-xl font-semibold text-[#1E3A8A] tabular-nums">
                {totalAngrezi}
              </p>
              <p className="text-[11px] text-[#526056]">Angrezi</p>
            </div>
            <div className="bg-[#F8F9F8] border border-[#E2E7E2] rounded-md py-3">
              <p className="font-serif text-xl font-semibold text-[#161E19] tabular-nums">
                {savedCount}
              </p>
              <p className="text-[11px] text-[#526056]">Saved</p>
            </div>
          </div>

          {/* Install App Row */}
          <div className="bg-[#F4F8F4] border border-[#D4E4D7] rounded-lg p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#14532D]">
                {lang === 'ur' ? 'Mobile / Desktop App' : 'Mobile / Desktop App'}
              </p>
              <p className="text-xs text-[#4F5D54]">
                {lang === 'ur'
                  ? 'Phone par install karein aur offline istemal karein'
                  : 'Install for quick home-screen & offline access'}
              </p>
            </div>
            <PWAInstallButton lang={lang} variant="primary" showInstalledBadge />
          </div>

          {/* Quick Profile Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSaved();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#161E19] bg-white hover:bg-[#F4F6F4] border border-[#D6DDD6] rounded-md cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ur' ? 'Saved List' : 'Saved'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#161E19] bg-white hover:bg-[#F4F6F4] border border-[#D6DDD6] rounded-md cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ur' ? 'English' : 'Roman Urdu'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAi();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#14532D] bg-[#F0FDF4] hover:bg-[#DCFCE7] border border-[#BBF7D0] rounded-md cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ur' ? 'AI Helper' : 'AI Guide'}</span>
            </button>
          </div>

          <p className="text-[11px] text-[#5B685F] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#14532D]" aria-hidden="true" />
            <span>
              {lang === 'ur'
                ? 'ShifaGuide · Salman Jatt Edition · Website & Installable App'
                : 'ShifaGuide · Salman Jatt Edition · Web & Installable App'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
