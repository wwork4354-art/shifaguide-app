import { Bookmark, BookmarkCheck, ArrowUpRight, Leaf, Mic } from 'lucide-react';
import { DesiRemedy, Language } from '../types/health';
import { AUDIENCE_OPTIONS, CATEGORY_OPTIONS, UI_TEXT } from '../data/labels';
import { useState } from 'react';

interface DesiCardProps {
  remedy: DesiRemedy;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetail: (remedy: DesiRemedy) => void;
  onAskAi: (remedy: DesiRemedy) => void;
}

export function DesiCard({
  remedy,
  lang,
  isSaved,
  onToggleSave,
  onOpenDetail,
  onAskAi,
}: DesiCardProps) {
  const [imgError, setImgError] = useState(false);
  const t = UI_TEXT[lang];

  const categoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === remedy.category)?.label[lang] || '';
  const audienceNames = remedy.audiences
    .map((a) => {
      const opt = AUDIENCE_OPTIONS.find((o) => o.value === a);
      return opt ? opt.label[lang].split(' ')[0] : a;
    })
    .join(', ');

  return (
    <article className="bg-white border border-[#DCE2DC] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#14532D]/40 flex flex-col">
      {remedy.image && (
        <div className="aspect-[16/9] w-full bg-[#EDF1EC] overflow-hidden relative">
          {!imgError ? (
            <img
              src={remedy.image}
              alt={remedy.title[lang]}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#14532D]/60 bg-gradient-to-br from-[#EEF2EE] to-[#E2E9E1]">
              <Leaf className="w-7 h-7" aria-hidden="true" />
              <span className="text-xs font-medium">{remedy.code}</span>
            </div>
          )}
        </div>
      )}

      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#526056] flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
              <span className="font-mono text-[#14532D] font-medium">{remedy.code}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{audienceNames}</span>
            </p>
            <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#161E19] leading-snug">
              {remedy.title[lang]}
            </h3>
            <p className="mt-1 text-sm text-[#4D5C52] leading-relaxed">
              {remedy.subtitle[lang]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(remedy.id)}
            aria-label={isSaved ? t.saved : t.save}
            aria-pressed={isSaved}
            className={`shrink-0 p-2 rounded-md border transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
              isSaved
                ? 'bg-[#14532D] text-white border-[#14532D]'
                : 'bg-transparent text-[#526056] border-[#DCE2DC] hover:text-[#14532D] hover:border-[#14532D]/40'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Bookmark className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <dl className="border-t border-[#E6EBE6] divide-y divide-[#EEF1EE] text-sm">
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#14532D] text-xs sm:text-[13px]">
              {t.whatItDoes}
            </dt>
            <dd className="text-[#26322B] leading-relaxed">
              {remedy.whatItDoes[lang]}
            </dd>
          </div>
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#161E19] text-xs sm:text-[13px]">
              {t.howToTake}
            </dt>
            <dd className="text-[#26322B] leading-relaxed">
              {remedy.howToTake[lang]}
            </dd>
          </div>
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#161E19] text-xs sm:text-[13px]">
              {t.whenToTake}
            </dt>
            <dd className="text-[#26322B] leading-relaxed">
              {remedy.whenToTake[lang]}
            </dd>
          </div>
        </dl>

        <div className="mt-auto pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EBE6]">
          <p className="text-xs text-[#7C3F0E] truncate max-w-[260px]">
            {t.caution}: {remedy.safetyCaution[lang]}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onAskAi(remedy)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:text-[#162C6B] whitespace-nowrap shrink-0 cursor-pointer py-1.5"
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ur' ? 'AI se Samjhein' : 'Ask AI'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDetail(remedy)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer py-1.5"
            >
              <span>{t.viewDetails}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
