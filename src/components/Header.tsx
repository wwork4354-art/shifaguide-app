import { Mic } from 'lucide-react';
import { Language } from '../types/health';
import { UI_TEXT } from '../data/labels';

interface HeaderProps {
  lang: Language;
  savedCount: number;
  onNavigateSection: (section: 'desi' | 'angrezi' | 'safety') => void;
  onOpenSaved: () => void;
  onOpenProfile: () => void;
  onOpenAi: () => void;
}

export function Header({
  lang,
  savedCount,
  onNavigateSection,
  onOpenSaved,
  onOpenProfile,
  onOpenAi,
}: HeaderProps) {
  const t = UI_TEXT[lang];

  return (
    <header className="sticky top-0 z-30 bg-[#F8F9F8]/95 backdrop-blur-sm border-b border-[#DDE2DD] no-print">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#161E19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14532D] rounded-sm"
        >
          {t.brand}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#47554C]">
          <button
            type="button"
            onClick={() => onNavigateSection('desi')}
            className="hover:text-[#14532D] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline"
          >
            {t.navDesi}
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('angrezi')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline"
          >
            {t.navAngrezi}
          </button>
          <button
            type="button"
            onClick={onOpenSaved}
            className="hover:text-[#161E19] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline tabular-nums"
          >
            {t.navSaved}{savedCount > 0 ? ` (${savedCount})` : ''}
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('safety')}
            className="hover:text-[#161E19] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline"
          >
            {t.navSafety}
          </button>
          <button
            type="button"
            onClick={onOpenProfile}
            className="text-[#14532D] font-semibold hover:text-[#0F3F22] transition-colors whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 hover:underline"
          >
            Salman Jatt
          </button>
        </nav>

        <button
          type="button"
          onClick={onOpenAi}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#14532D] hover:bg-[#114424] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
        >
          <Mic className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{lang === 'ur' ? 'AI se Poochein' : 'Ask AI Guide'}</span>
        </button>
      </div>
    </header>
  );
}
