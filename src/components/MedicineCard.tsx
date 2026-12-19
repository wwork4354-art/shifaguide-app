import { Bookmark, BookmarkCheck, ArrowUpRight, AlertTriangle, Mic } from 'lucide-react';
import { AngreziMedicine, Language } from '../types/health';
import { AUDIENCE_OPTIONS, CATEGORY_OPTIONS, UI_TEXT } from '../data/labels';

interface MedicineCardProps {
  medicine: AngreziMedicine;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onOpenDetail: (medicine: AngreziMedicine) => void;
  onAskAi: (medicine: AngreziMedicine) => void;
}

export function MedicineCard({
  medicine,
  lang,
  isSaved,
  onToggleSave,
  onOpenDetail,
  onAskAi,
}: MedicineCardProps) {
  const t = UI_TEXT[lang];

  const categoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === medicine.category)?.label[lang] || '';
  const audienceNames = medicine.audiences
    .map((a) => {
      const opt = AUDIENCE_OPTIONS.find((o) => o.value === a);
      return opt ? opt.label[lang].split(' ')[0] : a;
    })
    .join(', ');

  return (
    <article className="bg-white border border-[#D8DFE8] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#1E3A8A]/45 flex flex-col">
      <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-[#4C5A6B] flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
              <span className="font-mono text-[#1E3A8A] font-medium">{medicine.code}</span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  medicine.accessType === 'Rx'
                    ? 'font-semibold text-[#991B1B]'
                    : 'font-medium text-[#1E3A8A]'
                }
              >
                {medicine.accessType === 'Rx' ? t.rxLabel : t.otcLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
            </p>
            <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#111827] leading-snug">
              {medicine.genericName}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm text-[#4C5A6B]">
              {medicine.commonBrands} · {audienceNames}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(medicine.id)}
            aria-label={isSaved ? t.saved : t.save}
            aria-pressed={isSaved}
            className={`shrink-0 p-2 rounded-md border transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
              isSaved
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-transparent text-[#4C5A6B] border-[#D8DFE8] hover:text-[#1E3A8A] hover:border-[#1E3A8A]/40'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Bookmark className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Core requirement: directly under EVERY medicine show what it does, how to take, when to take */}
        <dl className="border-t border-[#E5EBF2] divide-y divide-[#EEF2F7] text-sm">
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#1E3A8A] text-xs sm:text-[13px]">
              {t.whatItDoes}
            </dt>
            <dd className="text-[#1F2937] leading-relaxed">
              {medicine.whatItDoes[lang]}
            </dd>
          </div>
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#111827] text-xs sm:text-[13px]">
              {t.howToTake}
            </dt>
            <dd className="text-[#1F2937] leading-relaxed">
              {medicine.howToTake[lang]}
            </dd>
          </div>
          <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-3">
            <dt className="font-semibold text-[#111827] text-xs sm:text-[13px]">
              {t.whenToTake}
            </dt>
            <dd className="text-[#1F2937] leading-relaxed">
              {medicine.whenToTake[lang]}
            </dd>
          </div>
        </dl>

        <div className="bg-[#FDF8F4] border border-[#EFE0D2] rounded-md p-3 flex items-start gap-2.5 text-xs leading-relaxed text-[#7C3F0E]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <span className="font-semibold">{t.caution}: </span>
            {medicine.warnings[lang]}
          </p>
        </div>

        <div className="mt-auto pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EBF2]">
          <p className="text-xs text-[#4C5A6B] truncate max-w-[220px]">
            {medicine.form[lang]}
          </p>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onAskAi(medicine)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap shrink-0 cursor-pointer py-1.5"
            >
              <Mic className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ur' ? 'AI se Samjhein' : 'Ask AI'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDetail(medicine)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:text-[#162C6B] whitespace-nowrap shrink-0 cursor-pointer py-1.5"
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
