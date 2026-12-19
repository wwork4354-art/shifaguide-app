import { useState, useRef, useEffect } from 'react';
import {
  X,
  Mic,
  Square,
  Send,
  Volume2,
  Loader2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { AiLanguageMode, Language } from '../types/health';
import { AiChatMessage, AiContextInfo, PhotoKey } from '../types/ai';
import { DESI_IMAGES } from '../data/desiRemedies';
import { AI_LANGUAGE_OPTIONS } from '../data/labels';
import { StepVisual } from './StepVisual';

interface AiHelperDrawerProps {
  open: boolean;
  lang: Language;
  context: AiContextInfo | null;
  initialQuery?: { text: string; viaVoice?: boolean; id: number } | null;
  onClose: () => void;
  onClearContext: () => void;
}

const PHOTO_MAP: Record<PhotoKey, { src: string; captionUr: string; captionEn: string }> = {
  hero: {
    src: DESI_IMAGES.hero,
    captionUr: 'Desi jadi-bootiyan aur gharelu tayari',
    captionEn: 'Traditional herbs and home preparation',
  },
  herbs: {
    src: DESI_IMAGES.herbs,
    captionUr: 'Saunf, ajwain, pudina aur qahwa ke ajza',
    captionEn: 'Fennel, carom seeds, mint and herbal ingredients',
  },
  turmeric: {
    src: DESI_IMAGES.turmeric,
    captionUr: 'Haldi doodh, adrak aur shahad ki tayari',
    captionEn: 'Warm turmeric milk, ginger and honey setup',
  },
  pharmacy: {
    src: DESI_IMAGES.pharmacy,
    captionUr: 'Sahi goli/syrup naapne ka mehfooz tarika',
    captionEn: 'Safe tablet, syrup spoon and thermometer guide',
  },
  family: {
    src: DESI_IMAGES.family,
    captionUr: 'Bachon, khawateen aur bazurgon ki ghizai hifazat',
    captionEn: 'Daily hydration, almonds, dates and gentle care',
  },
};

const QUICK_PROMPTS_UR = [
  'Panadol aur Brufen mein kya farq hai?',
  'Bachay ko bukhar aur dast ho to kya karein?',
  'Haldi doodh step by step kese banayein?',
  'Gas aur seenay ki jalan ke liye kab konsi dawa lein?',
];

const QUICK_PROMPTS_EN = [
  'Difference between Paracetamol and Ibuprofen?',
  'What to do for a child with fever and diarrhea?',
  'How to prepare turmeric milk step by step?',
  'Which medicine is best for gas and acidity?',
];

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export function AiHelperDrawer({
  open,
  lang,
  context,
  initialQuery,
  onClose,
  onClearContext,
}: AiHelperDrawerProps) {
  const [aiLangMode, setAiLangMode] = useState<AiLanguageMode>('auto');
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [expandedVisualIds, setExpandedVisualIds] = useState<Record<string, boolean>>({});
  const [stepIndices, setStepIndices] = useState<Record<string, number>>({});
  const lastInitialIdRef = useRef<number | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, expandedVisualIds]);

  useEffect(() => {
    if (!open) {
      stopRecording(false);
      stopAudio();
    }
  }, [open]);

  useEffect(() => {
    if (open && initialQuery && initialQuery.text.trim() && lastInitialIdRef.current !== initialQuery.id) {
      lastInitialIdRef.current = initialQuery.id;
      sendQuestion(initialQuery.text, { viaVoice: initialQuery.viaVoice, practicalMode: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialQuery]);

  useEffect(() => {
    return () => {
      stopRecording(false);
      stopAudio();
    };
  }, []);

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

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setPlayingId(null);
  };

  const stopRecording = (shouldTranscribe: boolean) => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: mimeType });
        chunksRef.current = [];
        streamRef.current?.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
        mediaRecorderRef.current = null;
        setIsRecording(false);
        setRecordSeconds(0);

        if (shouldTranscribe && blob.size > 500) {
          await transcribeAndAsk(blob, mimeType);
        }
      };
      recorder.stop();
    } else {
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
      setIsRecording(false);
      setRecordSeconds(0);
    }
  };

  const startRecording = async () => {
    setVoiceError(null);
    stopAudio();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setVoiceError(
        lang === 'ur'
          ? 'Is browser mein mic recording available nahi. Meherbani kar ke likh kar sawal poochein.'
          : 'Microphone recording is not supported in this browser. Please type your question.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : MediaRecorder.isTypeSupported('audio/mp4')
        ? 'audio/mp4'
        : '';

      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);

      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => {
          if (s >= 45) {
            stopRecording(true);
            return s;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      setVoiceError(
        lang === 'ur'
          ? 'Mic ki ijazat nahi mili. Browser settings mein microphone Allow karein ya likh kar poochein.'
          : 'Microphone permission was denied. Allow mic access or type your question.'
      );
    }
  };

  const transcribeAndAsk = async (blob: Blob, mimeType: string) => {
    setIsTranscribing(true);
    setVoiceError(null);
    try {
      const audioBase64 = await blobToBase64(blob);
      const res = await fetch('/api/ai/transcribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64, mimeType }),
      });
      const data = await res.json();
      if (!res.ok) {
        setVoiceError(data.error || 'Aawaz samajh nahi aayi.');
        return;
      }
      if (data.text) {
        await sendQuestion(data.text, { viaVoice: true, practicalMode: false });
      }
    } catch {
      setVoiceError(
        lang === 'ur'
          ? 'Network masla — aawaz bhejne mein mushkil hui.'
          : 'Network error while transcribing audio.'
      );
    } finally {
      setIsTranscribing(false);
    }
  };

  const sendQuestion = async (
    rawText: string,
    options?: { viaVoice?: boolean; practicalMode?: boolean }
  ) => {
    const clean = rawText.trim();
    if (!clean || isLoading) return;

    setVoiceError(null);
    setInputText('');
    const userMsg: AiChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
      viaVoice: options?.viaVoice,
    };

    const history = messages
      .filter((m) => !m.error)
      .slice(-4)
      .map((m) => ({
        role: m.role,
        text: m.role === 'assistant' ? m.reply?.answer || m.text : m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: clean,
          lang,
          aiLangMode,
          practicalMode: Boolean(options?.practicalMode),
          context,
          history,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text: '',
            error: data.error || 'AI jawab nahi de saka. Dobara koshish karein.',
          },
        ]);
        return;
      }

      const aiId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aiId,
          role: 'assistant',
          text: data.reply.answer,
          reply: data.reply,
        },
      ]);

      // Automatically open visual practical steps if user specifically requested practical mode
      if (options?.practicalMode) {
        setExpandedVisualIds((prev) => ({ ...prev, [aiId]: true }));
        setStepIndices((prev) => ({ ...prev, [aiId]: 0 }));
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: '',
          error:
            lang === 'ur'
              ? 'Internet ya server connection mein masla hai. Dobara koshish karein.'
              : 'Network error contacting the AI guide. Please try again.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const playSpeech = async (controlId: string, textToSpeak: string) => {
    if (playingId === controlId) {
      stopAudio();
      return;
    }
    stopAudio();
    setVoiceError(null);
    setTtsLoadingId(controlId);

    try {
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSpeak, lang, aiLangMode }),
      });
      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        setVoiceError(data.error || 'Audio play nahi ho saka.');
        return;
      }

      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      audioRef.current = audio;
      setPlayingId(controlId);
      audio.onended = () => {
        setPlayingId(null);
        audioRef.current = null;
      };
      audio.onerror = () => {
        setPlayingId(null);
        audioRef.current = null;
        setVoiceError('Audio chalane mein masla aaya.');
      };
      await audio.play();
    } catch {
      setVoiceError('Audio generate karne mein masla aaya.');
    } finally {
      setTtsLoadingId(null);
    }
  };

  if (!open) return null;

  const quickPrompts = lang === 'ur' ? QUICK_PROMPTS_UR : QUICK_PROMPTS_EN;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161E19]/50 backdrop-blur-[2px] no-print"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ShifaGuide AI Helper"
    >
      <aside
        className="w-full max-w-xl h-full bg-[#F8F9F8] border-l border-[#CFD6CF] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white border-b border-[#DCE2DC] px-5 py-4 flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 className="font-serif text-xl font-semibold text-[#161E19]">
              {lang === 'ur' ? 'ShifaGuide AI Helper' : 'ShifaGuide AI Helper'}
            </h2>
            <p className="text-xs text-[#526056]">
              {lang === 'ur'
                ? 'Urdu, Punjabi, Hindi, English ya koi bhi zaban — bol kar ya likh kar har ilaj poochein'
                : 'Ask about ANY treatment in Urdu, Punjabi, Hindi, English, or any world language'}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  stopAudio();
                  setMessages([]);
                }}
                aria-label={lang === 'ur' ? 'Nayi baat shuru karein' : 'Clear conversation'}
                className="p-2 rounded-md text-[#526056] hover:text-[#161E19] hover:bg-[#F1F4F1] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Helper"
              className="p-2 rounded-md text-[#526056] hover:text-[#161E19] hover:bg-[#F1F4F1] cursor-pointer min-w-[40px] min-h-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* World Language Selector */}
        <div className="bg-[#F4F6F4] border-b border-[#DCE2DC] px-5 py-2 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {AI_LANGUAGE_OPTIONS.map((opt) => {
            const active = aiLangMode === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAiLangMode(opt.value)}
                className={`px-2.5 py-1 text-[11px] font-medium rounded border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-white text-[#445249] border-[#D6DCD6] hover:border-[#14532D]/50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Active context bar if opened from a specific card */}
        {context && (
          <div className="bg-[#EEF4EF] border-b border-[#D6E3D8] px-5 py-2.5 flex items-center justify-between gap-3 text-xs shrink-0">
            <p className="text-[#14532D] truncate">
              <span className="font-semibold">
                {context.type === 'desi' ? 'Desi Totka:' : 'Angrezi Dawa:'}
              </span>{' '}
              {context.title}
            </p>
            <button
              type="button"
              onClick={onClearContext}
              className="text-[#526056] hover:text-[#161E19] shrink-0 cursor-pointer underline"
            >
              {lang === 'ur' ? 'Hataein' : 'Clear'}
            </button>
          </div>
        )}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {messages.length === 0 && (
            <div className="space-y-5">
              <div className="bg-white border border-[#DCE2DC] rounded-lg p-5 space-y-2">
                <p className="font-serif text-lg font-semibold text-[#161E19]">
                  {lang === 'ur'
                    ? 'Aap ko kya samajh nahi aa raha?'
                    : 'How can I help explain this?'}
                </p>
                <p className="text-sm text-[#4D5C52] leading-relaxed">
                  {lang === 'ur'
                    ? 'Mic ka button daba kar apni aawaz mein poochein ya neechay likhein. Agar phir bhi samajh na aaye to "Practical Samjhao" dabayein — main tasveer aur asaan steps ke sath dikhaunga.'
                    : 'Tap the microphone to ask by speaking or type below. Need extra clarity? Tap "Show Practically" for step-by-step visual instructions and audio read-aloud.'}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#526056]">
                  {lang === 'ur' ? 'Aam sawal (Click karein):' : 'Quick questions:'}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {quickPrompts.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendQuestion(q)}
                      className="text-left px-4 py-3 text-sm bg-white border border-[#DCE2DC] hover:border-[#14532D] rounded-lg text-[#161E19] transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg) => {
            if (msg.role === 'user') {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] bg-[#14532D] text-white rounded-lg px-4 py-3 text-sm leading-relaxed">
                    {msg.viaVoice && (
                      <p className="text-[11px] text-white/75 mb-1 flex items-center gap-1">
                        <Mic className="w-3 h-3" aria-hidden="true" />
                        <span>{lang === 'ur' ? 'Aawaz se poocha gaya' : 'Asked by voice'}</span>
                      </p>
                    )}
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            }

            if (msg.error) {
              return (
                <div
                  key={msg.id}
                  className="bg-[#FEF2F2] border border-[#FECACA] rounded-lg p-4 text-sm text-[#991B1B] flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{msg.error}</p>
                </div>
              );
            }

            const reply = msg.reply;
            if (!reply) return null;

            const isVisualOpen = Boolean(expandedVisualIds[msg.id]);
            const photo = PHOTO_MAP[reply.suggestedPhoto] || PHOTO_MAP.hero;
            const steps = reply.practicalSteps || [];
            const activeIdx = stepIndices[msg.id] ?? 0;
            const currentStep = steps[activeIdx];
            const isSpeakingSummary = playingId === msg.id;
            const isLoadingSummaryTts = ttsLoadingId === msg.id;

            return (
              <div
                key={msg.id}
                dir={reply.isRtl ? 'rtl' : 'ltr'}
                className="bg-white border border-[#DCE2DC] rounded-lg p-5 space-y-4"
              >
                {reply.detectedLanguage && (
                  <p className="text-[11px] font-medium text-[#526056]">
                    {reply.detectedLanguage}
                  </p>
                )}

                {/* Main Answer */}
                <p className="text-sm sm:text-[15px] text-[#161E19] leading-relaxed">
                  {reply.answer}
                </p>

                {/* Dual Global Treatment Breakdown: Desi + Angrezi */}
                {(reply.desiOption || reply.angreziOption) && (
                  <div className="grid grid-cols-1 gap-3 pt-1">
                    {reply.desiOption && (
                      <div className="rounded-md border border-[#D4E4D7] bg-[#F5FAF6] p-3.5 text-xs sm:text-[13px] leading-relaxed">
                        <p className="font-semibold text-[#14532D] mb-1">
                          {lang === 'ur' ? 'Desi / Gharelu Ilaj' : 'Desi / Home Care'}
                        </p>
                        <p className="text-[#1F2D24]">{reply.desiOption}</p>
                      </div>
                    )}
                    {reply.angreziOption && (
                      <div className="rounded-md border border-[#D0DCEF] bg-[#F4F7FC] p-3.5 text-xs sm:text-[13px] leading-relaxed">
                        <p className="font-semibold text-[#1E3A8A] mb-1">
                          {lang === 'ur' ? 'Angrezi Dawa (Clinical)' : 'Modern Medicine Guide'}
                        </p>
                        <p className="text-[#1E293B]">{reply.angreziOption}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Safety Note */}
                {reply.safetyNote && (
                  <div className="bg-[#FDF8F4] border border-[#EFE0D2] rounded-md p-3 flex items-start gap-2 text-xs text-[#7C3F0E] leading-relaxed">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{reply.safetyNote}</p>
                  </div>
                )}

                {/* Action buttons: Listen Aloud + Practical Visual Guide */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => playSpeech(msg.id, reply.summarySpeech || reply.answer)}
                    disabled={isLoadingSummaryTts}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                      isSpeakingSummary
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-[#1E3A8A] border-[#CBD5E1] hover:bg-[#EFF6FF]'
                    }`}
                  >
                    {isLoadingSummaryTts ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : isSpeakingSummary ? (
                      <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isSpeakingSummary
                        ? lang === 'ur'
                          ? 'Aawaz Rokein'
                          : 'Stop Audio'
                        : lang === 'ur'
                        ? 'Aawaz Mein Sunein'
                        : 'Listen Aloud'}
                    </span>
                  </button>

                  {steps.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedVisualIds((prev) => ({
                          ...prev,
                          [msg.id]: !prev[msg.id],
                        }))
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                        isVisualOpen
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#F0FDF4] text-[#14532D] border-[#BBF7D0] hover:bg-[#DCFCE7]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isVisualOpen
                          ? lang === 'ur'
                            ? 'Tasveer Guide Chhupayein'
                            : 'Hide Visual Guide'
                          : lang === 'ur'
                          ? 'Practical Samjhao + Tasveer'
                          : 'Show Practical Guide & Visual'}
                      </span>
                    </button>
                  )}
                </div>

                {/* Expanded Interactive Visual Practical Walkthrough */}
                {isVisualOpen && steps.length > 0 && currentStep && (
                  <div className="border-t border-[#E4E9E4] pt-4 space-y-4">
                    {/* Matched real high-res reference photo */}
                    <figure className="rounded-lg overflow-hidden border border-[#DCE2DC] bg-[#EEF2EE]">
                      <div className="aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={photo.src}
                          alt={lang === 'ur' ? photo.captionUr : photo.captionEn}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <figcaption className="px-3 py-2 text-xs text-[#4D5C52] bg-[#F4F6F4] border-t border-[#E4E9E4]">
                        {lang === 'ur' ? photo.captionUr : photo.captionEn}
                      </figcaption>
                    </figure>

                    {/* Active Illustrated Step Card */}
                    <div className="bg-[#F8F9F8] border border-[#DCE2DC] rounded-lg p-4 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-semibold text-[#14532D] tabular-nums">
                          Step {activeIdx + 1} / {steps.length}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setStepIndices((prev) => ({
                                ...prev,
                                [msg.id]: Math.max(0, activeIdx - 1),
                              }))
                            }
                            disabled={activeIdx === 0}
                            aria-label="Previous step"
                            className="p-1.5 rounded border border-[#CFD6CF] bg-white text-[#161E19] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setStepIndices((prev) => ({
                                ...prev,
                                [msg.id]: Math.min(steps.length - 1, activeIdx + 1),
                              }))
                            }
                            disabled={activeIdx === steps.length - 1}
                            aria-label="Next step"
                            className="p-1.5 rounded border border-[#CFD6CF] bg-white text-[#161E19] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-[136px_1fr] gap-4 items-center">
                        <StepVisual
                          visualType={currentStep.visualType}
                          stepNumber={activeIdx + 1}
                          timingOrAmount={currentStep.timingOrAmount}
                        />
                        <div className="space-y-2">
                          <h4 className="font-serif text-lg font-semibold text-[#161E19]">
                            {currentStep.title}
                          </h4>
                          <p className="text-sm text-[#26322B] leading-relaxed">
                            {currentStep.instruction}
                          </p>
                          <p className="text-xs text-[#526056]">
                            <span className="font-semibold text-[#14532D]">
                              {lang === 'ur' ? 'Yaad rakhein: ' : 'Tip: '}
                            </span>
                            {currentStep.tip}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              playSpeech(
                                `${msg.id}-step-${activeIdx}`,
                                `Step ${activeIdx + 1}: ${currentStep.title}. ${currentStep.instruction}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer pt-1"
                          >
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {playingId === `${msg.id}-step-${activeIdx}`
                                ? lang === 'ur'
                                  ? 'Rokein'
                                  : 'Stop'
                                : lang === 'ur'
                                ? 'Yeh step sunayein'
                                : 'Read this step'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Step progress dots */}
                      <div className="flex items-center gap-1.5 pt-1">
                        {steps.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              setStepIndices((prev) => ({ ...prev, [msg.id]: i }))
                            }
                            aria-label={`Go to step ${i + 1}`}
                            className={`h-2 rounded-full transition-all cursor-pointer ${
                              i === activeIdx
                                ? 'w-7 bg-[#14532D]'
                                : 'w-2 bg-[#CBD4CC] hover:bg-[#94A597]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* "Still don't understand?" ultra-simple retry button */}
                    <button
                      type="button"
                      onClick={() =>
                        sendQuestion(
                          lang === 'ur'
                            ? `Mujhe phir bhi sahi samajh nahi aaya. "${reply.answer.slice(0, 80)}..." ko bilkul bacchon ki tarah aasan, ghar ke practical steps mein samjhao ke ek ek cheez kese pakarni aur karni hai.`
                            : `I still don't understand fully. Please explain "${reply.answer.slice(0, 80)}..." again with ultra-simple, hands-on practical kitchen steps.`,
                          { practicalMode: true }
                        )
                      }
                      className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                    >
                      {lang === 'ur'
                        ? 'Phir bhi samajh na aaya? Aur aasan practical tariqa dikhao →'
                        : 'Still unclear? Show even simpler step-by-step instructions →'}
                    </button>
                  </div>
                )}

                {/* Follow-up suggestions */}
                {reply.followUpSuggestions?.length > 0 && (
                  <div className="pt-2 border-t border-[#EEF1EE] flex flex-wrap gap-1.5">
                    {reply.followUpSuggestions.map((f, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => sendQuestion(f)}
                        className="text-xs px-3 py-1.5 rounded-md bg-[#F4F6F4] hover:bg-[#E7ECE7] text-[#2B372F] border border-[#DDE3DD] transition-colors cursor-pointer text-left"
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="bg-white border border-[#DCE2DC] rounded-lg p-4 flex items-center gap-3 text-sm text-[#4D5C52]">
              <Loader2 className="w-4 h-4 animate-spin text-[#14532D]" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? 'Jawab aur practical steps tayyar ho rahay hain...'
                  : 'Preparing clear answer & practical steps...'}
              </span>
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Voice Error Banner */}
        {voiceError && (
          <div className="mx-5 mb-2 bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3 py-2 text-xs text-[#991B1B] flex items-center justify-between gap-2">
            <span>{voiceError}</span>
            <button
              type="button"
              onClick={() => setVoiceError(null)}
              className="font-semibold shrink-0 cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Voice + Text Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(inputText);
          }}
          className="bg-white border-t border-[#DCE2DC] p-4 shrink-0 space-y-2.5"
        >
          {isRecording && (
            <div className="flex items-center justify-between gap-3 bg-[#FEF2F2] border border-[#FECACA] rounded-md px-3.5 py-2 text-xs text-[#991B1B]">
              <span className="font-medium tabular-nums">
                {lang === 'ur'
                  ? `Aawaz record ho rahi hai... (${recordSeconds}s)`
                  : `Recording voice... (${recordSeconds}s)`}
              </span>
              <button
                type="button"
                onClick={() => stopRecording(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#991B1B] text-white rounded font-semibold cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>{lang === 'ur' ? 'Band Kar Ke Bhejein' : 'Stop & Send'}</span>
              </button>
            </div>
          )}

          {isTranscribing && (
            <div className="flex items-center gap-2 text-xs text-[#1E3A8A] px-1">
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? 'Aap ki aawaz samjhi ja rahi hai...'
                  : 'Transcribing your voice question...'}
              </span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (isRecording ? stopRecording(true) : startRecording())}
              disabled={isTranscribing || isLoading}
              aria-label={isRecording ? 'Stop recording' : 'Ask by voice'}
              title={lang === 'ur' ? 'Bol kar poochein' : 'Speak your question'}
              className={`shrink-0 h-11 w-11 rounded-lg border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50 ${
                isRecording
                  ? 'bg-[#991B1B] text-white border-[#991B1B]'
                  : 'bg-[#F0FDF4] text-[#14532D] border-[#BBF7D0] hover:bg-[#DCFCE7]'
              }`}
            >
              {isRecording ? (
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Mic className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                lang === 'ur'
                  ? 'Likh kar ya mic daba kar poochein...'
                  : 'Type or tap mic to ask...'
              }
              disabled={isLoading || isRecording || isTranscribing}
              className="flex-1 h-11 px-3.5 text-sm bg-[#F8F9F8] border border-[#CFD6CF] rounded-lg text-[#161E19] placeholder:text-[#6B766E] focus:outline-none focus:border-[#14532D] focus:bg-white disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isLoading || isRecording || isTranscribing}
              aria-label="Send question"
              className="shrink-0 h-11 px-4 rounded-lg bg-[#14532D] hover:bg-[#114424] text-white font-medium text-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </aside>
    </div>
  );
}
