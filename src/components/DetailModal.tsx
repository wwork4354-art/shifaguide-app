import { useState, useEffect } from 'react';
import { X, Bookmark, BookmarkCheck, Copy, Check, Printer, AlertTriangle, Mic } from 'lucide-react';
import { AngreziMedicine, DesiRemedy, Language } from '../types/health';
import { AUDIENCE_OPTIONS, CATEGORY_OPTIONS, UI_TEXT } from '../data/labels';

type DetailItem =
  | { type: 'desi'; data: DesiRemedy }
  | { type: 'angrezi'; data: AngreziMedicine };

interface DetailModalProps {
  item: DetailItem | null;
  lang: Language;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string, type: 'desi' | 'angrezi') => void;
  onAskAi: (item: Exclude<DetailItem, null>) => void;
}

export function DetailModal({
  item,
  lang,
  isSaved,
  onClose,
  onToggleSave,
  onAskAi,
}: DetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  const t = UI_TEXT[lang];
  const isDesi = item.type === 'desi';
  const accentText = isDesi ? 'text-[#14532D]' : 'text-[#1E3A8A]';
  const accentBtn = isDesi
    ? 'bg-[#14532D] hover:bg-[#114424] text-white border-[#14532D]'
    : 'bg-[#1E3A8A] hover:bg-[#162C6B] text-white border-[#1E3A8A]';

  const buildShareText = () => {
    if (item.type === 'desi') {
      const r = item.data;
      return `${r.title[lang]}\n\n${t.whatItDoes}: ${r.whatItDoes[lang]}\n\n${t.ingredients}:\n- ${r.ingredients[lang].join('\n- ')}\n\n${t.preparation}:\n${r.preparation[lang].map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n${t.howToTake}: ${r.howToTake[lang]}\n${t.whenToTake}: ${r.whenToTake[lang]}\n\n${t.caution}: ${r.safetyCaution[lang]}`;
    }
    const m = item.data;
    return `${m.genericName} (${m.commonBrands})\n${m.accessType === 'Rx' ? t.rxLabel : t.otcLabel}\n\n${t.whatItDoes}: ${m.whatItDoes[lang]}\n${t.howToTake}: ${m.howToTake[lang]}\n${t.whenToTake}: ${m.whenToTake[lang]}\n\n${t.adultDose}: ${m.adultDose[lang]}\n${t.childDose}: ${m.childDose[lang]}\n${t.elderlyDose}: ${m.elderlyDose[lang]}\n\n${t.caution}: ${m.warnings[lang]}\n${t.neverMix}: ${m.neverMixWith[lang]}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const categoryLabel =
    CATEGORY_OPTIONS.find((c) => c.value === item.data.category)?.label[lang] || '';
  const audienceNames = item.data.audiences
    .map((a) => AUDIENCE_OPTIONS.find((o) => o.value === a)?.label[lang] || a)
    .join(' · ');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#161E19]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-[#D4DBD4] rounded-lg shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E4E9E4] px-6 py-4 flex items-center justify-between gap-4 no-print">
          <p className="text-xs text-[#526056] flex items-center gap-2 tabular-nums truncate">
            <span className={`font-mono font-semibold ${accentText}`}>
              {item.data.code}
            </span>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{isDesi ? t.navDesi : t.navAngrezi}</span>
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-md text-[#526056] hover:text-[#161E19] hover:bg-[#F2F4F2] transition-colors cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            {item.type === 'angrezi' && (
              <p
                className={`text-xs font-semibold mb-1.5 ${
                  item.data.accessType === 'Rx' ? 'text-[#991B1B]' : 'text-[#1E3A8A]'
                }`}
              >
                {item.data.accessType === 'Rx' ? t.rxLabel : t.otcLabel} · {item.data.medicineClass[lang]}
              </p>
            )}
            <h2
              id="detail-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#161E19] leading-tight"
            >
              {item.type === 'desi' ? item.data.title[lang] : item.data.genericName}
            </h2>
            <p className="mt-2 text-sm text-[#4D5C52]">
              {item.type === 'desi'
                ? `${item.data.subtitle[lang]} · ${audienceNames}`
                : `${item.data.commonBrands} · ${item.data.form[lang]} · ${audienceNames}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={() => onToggleSave(item.data.id, item.type)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                isSaved
                  ? accentBtn
                  : 'bg-white text-[#161E19] border-[#CFD6CF] hover:bg-[#F4F6F4]'
              }`}
            >
              {isSaved ? (
                <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Bookmark className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isSaved ? t.saved : t.save}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#CFD6CF] bg-white text-[#161E19] hover:bg-[#F4F6F4] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{copied ? t.copied : t.copyText}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#CFD6CF] bg-white text-[#161E19] hover:bg-[#F4F6F4] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t.printGuide}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onAskAi(item);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md border border-[#14532D] bg-[#F0FDF4] text-[#14532D] hover:bg-[#DCFCE7] transition-colors cursor-pointer"
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ur' ? 'AI se Practical Samjhein' : 'Ask AI Practically'}</span>
            </button>
          </div>

          <dl className="border-t border-[#E4E9E4] divide-y divide-[#ECEFEC] text-sm">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
              <dt className={`font-semibold ${accentText}`}>{t.whatItDoes}</dt>
              <dd className="text-[#1F2A24] leading-relaxed">
                {item.data.whatItDoes[lang]}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
              <dt className="font-semibold text-[#161E19]">{t.howToTake}</dt>
              <dd className="text-[#1F2A24] leading-relaxed">
                {item.data.howToTake[lang]}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
              <dt className="font-semibold text-[#161E19]">{t.whenToTake}</dt>
              <dd className="text-[#1F2A24] leading-relaxed">
                {item.data.whenToTake[lang]}
              </dd>
            </div>

            {item.type === 'desi' ? (
              <>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.ingredients}</dt>
                  <dd className="text-[#1F2A24]">
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed">
                      {item.data.ingredients[lang].map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.preparation}</dt>
                  <dd className="text-[#1F2A24]">
                    <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                      {item.data.preparation[lang].map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#7C3F0E]">{t.avoidIf}</dt>
                  <dd className="text-[#5C300E] leading-relaxed">
                    {item.data.avoidIf[lang]}
                  </dd>
                </div>
              </>
            ) : (
              <>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.adultDose}</dt>
                  <dd className="text-[#1F2A24] leading-relaxed">
                    {item.data.adultDose[lang]}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.childDose}</dt>
                  <dd className="text-[#1F2A24] leading-relaxed">
                    {item.data.childDose[lang]}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.elderlyDose}</dt>
                  <dd className="text-[#1F2A24] leading-relaxed">
                    {item.data.elderlyDose[lang]}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#161E19]">{t.sideEffects}</dt>
                  <dd className="text-[#1F2A24] leading-relaxed">
                    {item.data.sideEffects[lang]}
                  </dd>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1.5 sm:gap-4">
                  <dt className="font-semibold text-[#991B1B]">{t.neverMix}</dt>
                  <dd className="text-[#7F1D1D] leading-relaxed">
                    {item.data.neverMixWith[lang]}
                  </dd>
                </div>
              </>
            )}
          </dl>

          <div className="bg-[#FDF8F4] border border-[#EFE0D2] rounded-md p-4 flex items-start gap-3 text-sm text-[#7C3F0E] leading-relaxed">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">{t.caution}</p>
              <p className="mt-1">
                {item.type === 'desi'
                  ? item.data.safetyCaution[lang]
                  : item.data.warnings[lang]}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#5B685F] leading-relaxed pt-2 border-t border-[#ECEFEC]">
            {t.disclaimerShort}
          </p>
        </div>
      </div>
    </div>
  );
}
