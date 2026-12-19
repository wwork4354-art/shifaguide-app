import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, ShieldAlert, Leaf, Pill, Languages, Mic, Square, Loader2, Globe } from 'lucide-react';
import {
  Audience,
  Category,
  Language,
  ViewMode,
  DesiRemedy,
  AngreziMedicine,
  SavedBookmark,
} from './types/health';
import { AiContextInfo } from './types/ai';
import { DESI_REMEDIES, DESI_IMAGES } from './data/desiRemedies';
import { ANGREZI_MEDICINES } from './data/angreziMedicines';
import {
  AUDIENCE_OPTIONS,
  CATEGORY_OPTIONS,
  SAFETY_RED_FLAGS,
  UI_TEXT,
} from './data/labels';
import { Header } from './components/Header';
import { DesiCard } from './components/DesiCard';
import { MedicineCard } from './components/MedicineCard';
import { DetailModal } from './components/DetailModal';
import { SavedDrawer } from './components/SavedDrawer';
import { AiHelperDrawer } from './components/AiHelperDrawer';
import { PWAInstallButton } from './components/PWAInstallButton';
import { ProfileModal } from './components/ProfileModal';
import { OfflineBanner } from './components/OfflineBanner';

const BOOKMARKS_KEY = 'shifaguide_bookmarks_v1';
const LANG_KEY = 'shifaguide_lang_v1';

type DetailSelection =
  | { type: 'desi'; data: DesiRemedy }
  | { type: 'angrezi'; data: AngreziMedicine }
  | null;

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'ur';
    } catch {
      return 'ur';
    }
  });
  const [audience, setAudience] = useState<Audience>('all');
  const [category, setCategory] = useState<Category>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('split');
  const [query, setQuery] = useState('');
  const [selectedDetail, setSelectedDetail] = useState<DetailSelection>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiContext, setAiContext] = useState<AiContextInfo | null>(null);
  const [aiInitialQuery, setAiInitialQuery] = useState<{ text: string; viaVoice?: boolean; id: number } | null>(null);
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [medBannerErr, setMedBannerErr] = useState(false);
  const [searchRecording, setSearchRecording] = useState(false);
  const [searchTranscribing, setSearchTranscribing] = useState(false);
  const [searchVoiceMsg, setSearchVoiceMsg] = useState<string | null>(null);
  const [lastSpokenOriginal, setLastSpokenOriginal] = useState<string | null>(null);
  const searchRecorderRef = useRef<MediaRecorder | null>(null);
  const searchStreamRef = useRef<MediaStream | null>(null);
  const searchChunksRef = useRef<Blob[]>([]);

  const [bookmarks, setBookmarks] = useState<SavedBookmark[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const t = UI_TEXT[lang];

  const isBookmarked = (id: string) => bookmarks.some((b) => b.id === id);

  const toggleBookmark = (id: string, type: 'desi' | 'angrezi') => {
    setBookmarks((prev) => {
      if (prev.some((b) => b.id === id)) {
        return prev.filter((b) => b.id !== id);
      }
      return [{ id, type, savedAt: new Date().toISOString() }, ...prev];
    });
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDesi = useMemo(() => {
    return DESI_REMEDIES.filter((r) => {
      if (audience !== 'all' && !r.audiences.includes(audience)) return false;
      if (category !== 'all' && r.category !== category) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        r.title.ur,
        r.title.en,
        r.subtitle.ur,
        r.subtitle.en,
        r.whatItDoes.ur,
        r.whatItDoes.en,
        r.bestFor.ur,
        r.bestFor.en,
        ...r.ingredients.ur,
        ...r.ingredients.en,
        ...r.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [audience, category, normalizedQuery]);

  const filteredAngrezi = useMemo(() => {
    return ANGREZI_MEDICINES.filter((m) => {
      if (audience !== 'all' && !m.audiences.includes(audience)) return false;
      if (category !== 'all' && m.category !== category) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        m.genericName,
        m.commonBrands,
        m.medicineClass.ur,
        m.medicineClass.en,
        m.whatItDoes.ur,
        m.whatItDoes.en,
        m.howToTake.ur,
        m.howToTake.en,
        m.whenToTake.ur,
        m.whenToTake.en,
        ...m.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [audience, category, normalizedQuery]);

  const resetFilters = () => {
    setAudience('all');
    setCategory('all');
    setQuery('');
  };

  const handleNavigateSection = (section: 'desi' | 'angrezi' | 'safety') => {
    if (section === 'desi' && viewMode === 'angrezi') {
      setViewMode('split');
    }
    if (section === 'angrezi' && viewMode === 'desi') {
      setViewMode('split');
    }
    setTimeout(() => {
      const el = document.getElementById(section);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const openAiGeneral = () => {
    setAiContext(null);
    setAiOpen(true);
  };

  const openAiWithQuery = (text: string, viaVoice = false) => {
    setAiContext(null);
    setAiInitialQuery({ text, viaVoice, id: Date.now() });
    setAiOpen(true);
  };

  const stopSearchVoice = () => {
    const rec = searchRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    } else {
      searchStreamRef.current?.getTracks().forEach((tr) => tr.stop());
      searchStreamRef.current = null;
      setSearchRecording(false);
    }
  };

  const toggleSearchVoice = async () => {
    if (searchRecording) {
      stopSearchVoice();
      return;
    }
    setSearchVoiceMsg(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setSearchVoiceMsg(
        lang === 'ur'
          ? 'Is browser mein mic available nahi — neechay likh kar search karein.'
          : 'Microphone not supported here — please type to search.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      searchStreamRef.current = stream;
      searchChunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : '';
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) searchChunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        const finalMime = recorder.mimeType || 'audio/webm';
        const blob = new Blob(searchChunksRef.current, { type: finalMime });
        searchChunksRef.current = [];
        searchStreamRef.current?.getTracks().forEach((tr) => tr.stop());
        searchStreamRef.current = null;
        searchRecorderRef.current = null;
        setSearchRecording(false);

        if (blob.size < 400) return;

        setSearchTranscribing(true);
        try {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const res = typeof reader.result === 'string' ? reader.result : '';
              resolve(res.includes(',') ? res.split(',')[1] : res);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });

          const resp = await fetch('/api/ai/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ audioBase64: base64, mimeType: finalMime, forSearch: true }),
          });
          const data = await resp.json();
          if (!resp.ok || !data.text) {
            setSearchVoiceMsg(data.error || 'Aawaz samajh nahi aayi — dobara bolein.');
            return;
          }

          setLastSpokenOriginal(data.text);
          setQuery(data.searchKeyword || data.text);
          setSearchVoiceMsg(
            lang === 'ur'
              ? `Aap ne poocha: "${data.text}"`
              : `Heard: "${data.text}"`
          );

          // Scroll gently to results area
          setTimeout(() => {
            document.getElementById('results-toolbar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 150);
        } catch {
          setSearchVoiceMsg('Network masla — dobara koshish karein.');
        } finally {
          setSearchTranscribing(false);
        }
      };

      searchRecorderRef.current = recorder;
      recorder.start();
      setSearchRecording(true);
    } catch {
      setSearchVoiceMsg(
        lang === 'ur'
          ? 'Mic ki ijazat nahi mili. Browser settings mein Allow karein.'
          : 'Microphone access denied. Please allow mic permission.'
      );
    }
  };

  const openAiForDesi = (remedy: DesiRemedy) => {
    setAiContext({
      type: 'desi',
      title: remedy.title[lang],
      summary: `${remedy.whatItDoes[lang]} | ${remedy.howToTake[lang]} | ${remedy.whenToTake[lang]} | Caution: ${remedy.safetyCaution[lang]}`,
    });
    setAiOpen(true);
  };

  const openAiForMedicine = (medicine: AngreziMedicine) => {
    setAiContext({
      type: 'angrezi',
      title: `${medicine.genericName} (${medicine.commonBrands})`,
      summary: `${medicine.whatItDoes[lang]} | ${medicine.howToTake[lang]} | ${medicine.whenToTake[lang]} | Warning: ${medicine.warnings[lang]}`,
    });
    setAiOpen(true);
  };

  const showDesi = viewMode === 'split' || viewMode === 'desi';
  const showAngrezi = viewMode === 'split' || viewMode === 'angrezi';

  return (
    <div id="top" className="min-h-screen bg-[#F8F9F8] text-[#161E19] flex flex-col">
      <Header
        lang={lang}
        savedCount={bookmarks.length}
        onNavigateSection={handleNavigateSection}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenAi={openAiGeneral}
      />

      <main className="flex-1">
        {/* Editorial Hero Split */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-[#14532D] tracking-wide">
                {t.heroKicker}
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.35rem)] font-semibold leading-[1.12] tracking-tight text-[#161E19]">
                {t.heroTitle}
              </h1>
              <p className="mt-4 text-base text-[#46544B] leading-relaxed max-w-[60ch]">
                {t.heroDesc}
              </p>

              {/* Inline Live Search + Any-Language Voice Search */}
              <div className="mt-7 flex items-center gap-2 max-w-xl">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#5D6B62] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setLastSpokenOriginal(null);
                    }}
                    placeholder={
                      lang === 'ur'
                        ? 'Urdu, Punjabi, English — koi bhi bimari ya dawa khojein...'
                        : 'Search any illness or medicine in any language...'
                    }
                    aria-label={t.searchPlaceholder}
                    className="w-full h-12 pl-11 pr-10 text-sm bg-white border border-[#CFD6CF] rounded-lg text-[#161E19] placeholder:text-[#6E7A72] focus:outline-none focus:border-[#14532D] focus:ring-2 focus:ring-[#14532D]/15 transition-all"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setLastSpokenOriginal(null);
                        setSearchVoiceMsg(null);
                      }}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#5D6B62] hover:text-[#161E19] cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={toggleSearchVoice}
                  disabled={searchTranscribing}
                  title={
                    lang === 'ur'
                      ? 'Urdu, Punjabi, English ya kisi bhi zaban mein bol kar search karein'
                      : 'Speak in Urdu, Punjabi, English, or any language'
                  }
                  aria-label={searchRecording ? 'Stop voice search' : 'Voice search in any language'}
                  className={`shrink-0 h-12 px-4 rounded-lg border font-medium text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
                    searchRecording
                      ? 'bg-[#991B1B] text-white border-[#991B1B]'
                      : 'bg-[#14532D] hover:bg-[#114424] text-white border-[#14532D]'
                  }`}
                >
                  {searchTranscribing ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : searchRecording ? (
                    <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Mic className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline whitespace-nowrap">
                    {searchTranscribing
                      ? lang === 'ur'
                        ? 'Sun raha...'
                        : 'Listening...'
                      : searchRecording
                      ? lang === 'ur'
                        ? 'Band Karein'
                        : 'Stop'
                      : lang === 'ur'
                      ? 'Bol Kar Search'
                      : 'Voice Search'}
                  </span>
                </button>
              </div>

              {searchVoiceMsg && (
                <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#14532D]">
                  <span>{searchVoiceMsg}</span>
                  {lastSpokenOriginal && (
                    <button
                      type="button"
                      onClick={() => openAiWithQuery(lastSpokenOriginal, true)}
                      className="font-semibold text-[#1E3A8A] underline underline-offset-2 cursor-pointer"
                    >
                      {lang === 'ur'
                        ? 'AI se isi zaban mein poora ilaj dekhein →'
                        : 'Get full AI treatment in this language →'}
                    </button>
                  )}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <PWAInstallButton lang={lang} variant="secondary" showInstalledBadge />

                <button
                  type="button"
                  onClick={() => setProfileOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#161E19] bg-white hover:bg-[#F2F5F2] border border-[#CFD6CF] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-full bg-[#14532D] text-white text-[10px] font-serif font-semibold inline-flex items-center justify-center shrink-0">
                    SJ
                  </span>
                  <span>Salman Jatt</span>
                </button>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <button
                  type="button"
                  onClick={() =>
                    query.trim()
                      ? openAiWithQuery(lastSpokenOriginal || query.trim())
                      : openAiGeneral()
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:text-[#0F3F22] underline underline-offset-4 cursor-pointer"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {query.trim()
                      ? lang === 'ur'
                        ? `"${query.trim()}" — Duniya bhar ka poora Desi aur Angrezi ilaj AI se dekhein`
                        : `Ask AI for full global Desi & medical guide for "${query.trim()}"`
                      : lang === 'ur'
                      ? 'Urdu · Punjabi · English · Har Zaban mein Bol Kar AI se Poochein'
                      : 'Ask AI in Urdu, Punjabi, Hindi, English or any language'}
                  </span>
                </button>
              </div>

              <p className="mt-3 text-xs text-[#5E6B62] max-w-xl leading-relaxed">
                {t.disclaimerShort}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-64 sm:h-80 lg:h-full lg:min-h-[380px] rounded-lg overflow-hidden border border-[#DCE2DC] bg-[#EAEFEA]">
                {!heroImgErr ? (
                  <img
                    src={DESI_IMAGES.hero}
                    alt="Fresh ginger, raw honey, turmeric powder, cardamom pods, cinnamon, fennel seeds and marble mortar"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgErr(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#14532D]/60 bg-gradient-to-br from-[#EDF2ED] to-[#DFE7DF]">
                    <Leaf className="w-10 h-10" aria-hidden="true" />
                    <span className="font-serif text-lg">ShifaGuide</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Hairline Index Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#DCE2DC] divide-y lg:divide-y-0 lg:divide-x divide-[#DCE2DC]">
            <div className="py-4 pr-4 lg:px-5 first:lg:pl-0">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#14532D] tabular-nums">
                {DESI_REMEDIES.length}
              </p>
              <p className="mt-0.5 text-xs text-[#4F5D54]">{t.statDesi}</p>
            </div>
            <div className="py-4 pl-4 lg:px-5">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E3A8A] tabular-nums">
                {ANGREZI_MEDICINES.length}
              </p>
              <p className="mt-0.5 text-xs text-[#4F5D54]">{t.statAngrezi}</p>
            </div>
            <div className="py-4 pr-4 lg:px-5">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161E19] tabular-nums">
                {t.statGroupsVal}
              </p>
              <p className="mt-0.5 text-xs text-[#4F5D54]">{t.statGroups}</p>
            </div>
            <div className="py-4 pl-4 lg:px-5">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161E19]">
                {t.statOfflineVal}
              </p>
              <p className="mt-0.5 text-xs text-[#4F5D54]">{t.statOffline}</p>
            </div>
          </div>
        </section>

        {/* Interactive Workspace Toolbar */}
        <section id="results-toolbar" className="scroll-mt-20 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-6 no-print">
          <div className="bg-white border border-[#DCE2DC] rounded-lg p-4 sm:p-5 space-y-4">
            {/* Row 1: View Mode + Language Switch */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex items-center p-1 bg-[#F1F4F1] rounded-md border border-[#E2E7E2]"
                role="tablist"
                aria-label="View mode"
              >
                {(['split', 'desi', 'angrezi'] as ViewMode[]).map((mode) => {
                  const active = viewMode === mode;
                  const label =
                    mode === 'split'
                      ? t.viewSplit
                      : mode === 'desi'
                      ? t.viewDesi
                      : t.viewAngrezi;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setViewMode(mode)}
                      className={`px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? mode === 'angrezi'
                            ? 'bg-[#1E3A8A] text-white'
                            : 'bg-[#14532D] text-white'
                          : 'text-[#445249] hover:text-[#161E19]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setLang(lang === 'ur' ? 'en' : 'ur')}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#161E19] bg-[#F4F6F4] hover:bg-[#E9EDE9] border border-[#DCE2DC] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Languages className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                <span>{t.langToggle}</span>
              </button>
            </div>

            {/* Row 2: Audience Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-3 border-t border-[#ECEFEC]">
              <span className="text-xs font-semibold text-[#526056] shrink-0 min-w-[78px]">
                {lang === 'ur' ? 'Kis ke Liye:' : 'Who is it for:'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {AUDIENCE_OPTIONS.map((opt) => {
                  const active = audience === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAudience(opt.value)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#161E19] text-white border-[#161E19]'
                          : 'bg-transparent text-[#445249] border-[#DCE2DC] hover:border-[#161E19]/40 hover:text-[#161E19]'
                      }`}
                    >
                      {opt.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Row 3: Problem Category Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 pt-3 border-t border-[#ECEFEC]">
              <span className="text-xs font-semibold text-[#526056] shrink-0 min-w-[78px]">
                {lang === 'ur' ? 'Masla:' : 'Concern:'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {CATEGORY_OPTIONS.map((opt) => {
                  const active = category === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setCategory(opt.value)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-transparent text-[#445249] border-[#DCE2DC] hover:border-[#14532D]/40 hover:text-[#14532D]'
                      }`}
                    >
                      {opt.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Core Dual-Track Content: Desi Elaaj (Left) & Angrezi Dawa (Right) */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div
            className={`grid gap-8 lg:gap-10 items-start ${
              viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {/* LEFT: Desi Elaaj */}
            {showDesi && (
              <div id="desi" className="scroll-mt-20 space-y-5">
                <div className="pb-4 border-b border-[#14532D]/25 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#14532D] flex items-center gap-1.5">
                      <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ur' ? '01. Qudrati Gharelu Ilaj' : '01. Traditional Botanical Care'}</span>
                    </p>
                    <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#161E19]">
                      {t.desiHeading}
                    </h2>
                    <p className="mt-1 text-sm text-[#4F5D54] leading-relaxed">
                      {t.desiSub}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#14532D] shrink-0 tabular-nums">
                    {filteredDesi.length}
                  </span>
                </div>

                {filteredDesi.length === 0 ? (
                  <div className="bg-white border border-[#DCE2DC] rounded-lg p-8 text-center space-y-3">
                    <p className="text-sm text-[#4F5D54]">{t.noResults}</p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      {query.trim() && (
                        <button
                          type="button"
                          onClick={() => openAiWithQuery(lastSpokenOriginal || query.trim())}
                          className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#162C6B] cursor-pointer"
                        >
                          {lang === 'ur' ? 'AI se iska poora ilaj poochein' : 'Ask AI for full treatment'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#114424] cursor-pointer"
                      >
                        {t.resetFilters}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === 'desi'
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                        : 'flex flex-col gap-5'
                    }
                  >
                    {filteredDesi.map((remedy) => (
                      <DesiCard
                        key={remedy.id}
                        remedy={remedy}
                        lang={lang}
                        isSaved={isBookmarked(remedy.id)}
                        onToggleSave={(id) => toggleBookmark(id, 'desi')}
                        onOpenDetail={(r) => setSelectedDetail({ type: 'desi', data: r })}
                        onAskAi={openAiForDesi}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* RIGHT: Angrezi Dawa */}
            {showAngrezi && (
              <div id="angrezi" className="scroll-mt-20 space-y-5">
                <div className="pb-4 border-b border-[#1E3A8A]/25 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#1E3A8A] flex items-center gap-1.5">
                      <Pill className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'ur' ? '02. Modern Clinical Guide' : '02. Evidence-Based Medicine Guide'}</span>
                    </p>
                    <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#111827]">
                      {t.angreziHeading}
                    </h2>
                    <p className="mt-1 text-sm text-[#4C5A6B] leading-relaxed">
                      {t.angreziSub}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#1E3A8A] shrink-0 tabular-nums">
                    {filteredAngrezi.length}
                  </span>
                </div>

                {/* Editorial visual header balancing the right column */}
                <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-[#D8DFE8] bg-[#EDF1F6]">
                  {!medBannerErr ? (
                    <img
                      src={DESI_IMAGES.pharmacy}
                      alt="Clean modern medicine blister packs, graduated dosing spoon, digital thermometer and glass of water"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => setMedBannerErr(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#1E3A8A]/60 bg-gradient-to-br from-[#EEF2F7] to-[#DFE6F0]">
                      <Pill className="w-7 h-7" aria-hidden="true" />
                      <span className="text-xs font-medium">{t.angreziHeading}</span>
                    </div>
                  )}
                </div>

                {filteredAngrezi.length === 0 ? (
                  <div className="bg-white border border-[#D8DFE8] rounded-lg p-8 text-center space-y-3">
                    <p className="text-sm text-[#4C5A6B]">{t.noResults}</p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      {query.trim() && (
                        <button
                          type="button"
                          onClick={() => openAiWithQuery(lastSpokenOriginal || query.trim())}
                          className="px-4 py-2 text-xs font-medium text-white bg-[#14532D] rounded-md hover:bg-[#114424] cursor-pointer"
                        >
                          {lang === 'ur' ? 'AI se iska poora ilaj poochein' : 'Ask AI for full treatment'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#162C6B] cursor-pointer"
                      >
                        {t.resetFilters}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === 'angrezi'
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                        : 'flex flex-col gap-5'
                    }
                  >
                    {filteredAngrezi.map((medicine) => (
                      <MedicineCard
                        key={medicine.id}
                        medicine={medicine}
                        lang={lang}
                        isSaved={isBookmarked(medicine.id)}
                        onToggleSave={(id) => toggleBookmark(id, 'angrezi')}
                        onOpenDetail={(m) => setSelectedDetail({ type: 'angrezi', data: m })}
                        onAskAi={openAiForMedicine}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Emergency & Safety Red Flags Band */}
        <section
          id="safety"
          className="scroll-mt-16 bg-white border-t border-b border-[#DCE2DC] py-14 sm:py-16"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#991B1B] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ur' ? 'Zaroori Hifazati Qawaid' : 'Essential Clinical Safety'}</span>
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#161E19]">
                {t.safetyTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#4D5C52] leading-relaxed">
                {t.safetySub}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 border-t border-[#E6EBE6] pt-8">
              {SAFETY_RED_FLAGS.map((flag, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#161E19]">
                    <span className="font-mono text-xs text-[#991B1B] mr-2 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {flag.title[lang]}
                  </h3>
                  <p className="text-sm text-[#4D5C52] leading-relaxed">
                    {flag.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Institutional Footer */}
      <footer className="bg-[#F8F9F8] py-10 no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <p className="font-serif text-lg font-semibold text-[#161E19]">
              {t.brand} · <span className="font-normal text-[#14532D]">Salman Jatt</span>
            </p>
            <p className="text-xs text-[#526056] leading-relaxed">
              {t.footerNote}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#47554C]">
            <PWAInstallButton lang={lang} variant="secondary" />
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="text-[#14532D] font-semibold hover:underline cursor-pointer"
            >
              Salman Jatt
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('desi')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              {t.navDesi}
            </button>
            <button
              type="button"
              onClick={() => handleNavigateSection('angrezi')}
              className="hover:text-[#1E3A8A] cursor-pointer"
            >
              {t.navAngrezi}
            </button>
            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              className="hover:text-[#161E19] cursor-pointer tabular-nums"
            >
              {t.navSaved} ({bookmarks.length})
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'ur' ? 'en' : 'ur')}
              className="hover:text-[#14532D] cursor-pointer"
            >
              {t.langToggle}
            </button>
          </div>
        </div>
      </footer>

      <DetailModal
        item={selectedDetail}
        lang={lang}
        isSaved={selectedDetail ? isBookmarked(selectedDetail.data.id) : false}
        onClose={() => setSelectedDetail(null)}
        onToggleSave={toggleBookmark}
        onAskAi={(item) =>
          item.type === 'desi' ? openAiForDesi(item.data) : openAiForMedicine(item.data)
        }
      />

      <SavedDrawer
        open={savedOpen}
        lang={lang}
        bookmarks={bookmarks}
        desiRemedies={DESI_REMEDIES}
        angreziMedicines={ANGREZI_MEDICINES}
        onClose={() => setSavedOpen(false)}
        onRemove={(id) =>
          setBookmarks((prev) => prev.filter((b) => b.id !== id))
        }
        onOpenDesi={(remedy) => setSelectedDetail({ type: 'desi', data: remedy })}
        onOpenAngrezi={(medicine) =>
          setSelectedDetail({ type: 'angrezi', data: medicine })
        }
      />

      <AiHelperDrawer
        open={aiOpen}
        lang={lang}
        context={aiContext}
        initialQuery={aiInitialQuery}
        onClose={() => setAiOpen(false)}
        onClearContext={() => setAiContext(null)}
      />

      <ProfileModal
        open={profileOpen}
        lang={lang}
        savedCount={bookmarks.length}
        totalDesi={DESI_REMEDIES.length}
        totalAngrezi={ANGREZI_MEDICINES.length}
        onClose={() => setProfileOpen(false)}
        onOpenSaved={() => setSavedOpen(true)}
        onToggleLang={() => setLang(lang === 'ur' ? 'en' : 'ur')}
        onOpenAi={openAiGeneral}
      />

      <OfflineBanner lang={lang} />
    </div>
  );
}
