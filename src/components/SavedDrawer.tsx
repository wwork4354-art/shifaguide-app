import { X, Trash2, ArrowUpRight } from 'lucide-react';
import { AngreziMedicine, DesiRemedy, Language, SavedBookmark } from '../types/health';
import { UI_TEXT } from '../data/labels';

interface SavedDrawerProps {
  open: boolean;
  lang: Language;
  bookmarks: SavedBookmark[];
  desiRemedies: DesiRemedy[];
  angreziMedicines: AngreziMedicine[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onOpenDesi: (remedy: DesiRemedy) => void;
  onOpenAngrezi: (medicine: AngreziMedicine) => void;
}

export function SavedDrawer({
  open,
  lang,
  bookmarks,
  desiRemedies,
  angreziMedicines,
  onClose,
  onRemove,
  onOpenDesi,
  onOpenAngrezi,
}: SavedDrawerProps) {
  if (!open) return null;
  const t = UI_TEXT[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161E19]/45 backdrop-blur-[1px] no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.savedTitle}
    >
      <aside
        className="w-full max-w-md h-full bg-white border-l border-[#D8DFD8] flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E4E9E4] flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-semibold text-[#161E19]">
            {t.savedTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-md text-[#526056] hover:text-[#161E19] hover:bg-[#F2F4F2] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {bookmarks.length === 0 ? (
            <p className="text-sm text-[#526056] leading-relaxed">{t.savedEmpty}</p>
          ) : (
            <ul className="divide-y divide-[#ECEFEC]">
              {bookmarks.map((bm) => {
                if (bm.type === 'desi') {
                  const r = desiRemedies.find((d) => d.id === bm.id);
                  if (!r) return null;
                  return (
                    <li key={bm.id} className="py-4 flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDesi(r);
                        }}
                        className="text-left group cursor-pointer min-w-0 flex-1"
                      >
                        <p className="text-xs text-[#14532D] font-medium">
                          {r.code} · {t.navDesi}
                        </p>
                        <p className="mt-0.5 font-serif text-base font-semibold text-[#161E19] group-hover:text-[#14532D] flex items-center gap-1">
                          <span className="truncate">{r.title[lang]}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                        </p>
                        <p className="mt-0.5 text-xs text-[#526056] truncate">
                          {r.whenToTake[lang]}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(bm.id)}
                        aria-label={`Remove ${r.title[lang]}`}
                        className="p-2 text-[#6B766E] hover:text-[#991B1B] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                }

                const m = angreziMedicines.find((a) => a.id === bm.id);
                if (!m) return null;
                return (
                  <li key={bm.id} className="py-4 flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenAngrezi(m);
                      }}
                      className="text-left group cursor-pointer min-w-0 flex-1"
                    >
                      <p className="text-xs text-[#1E3A8A] font-medium">
                        {m.code} · {t.navAngrezi}
                      </p>
                      <p className="mt-0.5 font-serif text-base font-semibold text-[#161E19] group-hover:text-[#1E3A8A] flex items-center gap-1">
                        <span className="truncate">{m.genericName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" aria-hidden="true" />
                      </p>
                      <p className="mt-0.5 text-xs text-[#526056] truncate">
                        {m.whenToTake[lang]}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(bm.id)}
                      aria-label={`Remove ${m.genericName}`}
                      className="p-2 text-[#6B766E] hover:text-[#991B1B] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
