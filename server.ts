import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Shared standard client for gemini-helium text/structured reasoning
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for gemini-3.5-transcribe and gemini-3.8-flash-lite-tts
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const app = express();
app.use(express.json({ limit: '12mb' }));

function getReadableErrorMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message: 'API key configure nahi hai. Settings > Secrets panel mein GEMINI_API_KEY set karein.',
    };
  }
  if (lower.includes('403') || lower.includes('permission_denied') || lower.includes('api_key_invalid')) {
    return {
      status: 403,
      message: 'API key ghalat ya inactive hai. Settings > Secrets panel mein key check karein.',
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'AI quota abhi limit par hai. Thori der baad dobara koshish karein.',
    };
  }
  return {
    status: 500,
    message: raw || 'AI service mein masla aya. Dobara koshish karein.',
  };
}

function resolveLanguageInstruction(aiLangMode?: string, fallbackLang?: string): string {
  switch (aiLangMode) {
    case 'auto':
      return 'Respond in the EXACT SAME language and script the user asked in (supports Urdu script, Roman Urdu, Punjabi Gurmukhi/Shahmukhi, Hindi, Pashto, Sindhi, Saraiki, Arabic, English, Bengali, Spanish, French, Turkish, Persian, and ANY world language). If the user spoke or typed in Urdu/Hindi/Punjabi mixed with English, mirror their exact natural style.';
    case 'ur-script':
      return 'Respond in natural, respectful Urdu script (اردو). Keep common medicine generic names (e.g. Paracetamol, ORS) clear in parentheses if helpful. Set isRtl to true.';
    case 'pa':
      return 'Respond in clear, warm everyday Punjabi (use Gurmukhi ਪੰਜਾਬੀ if the user wrote Gurmukhi, Shahmukhi/Urdu script if the user wrote Urdu/Shahmukhi, or simple Roman Punjabi if the user wrote in Latin letters). Keep medicine names clear.';
    case 'hi':
      return 'Respond in clear, respectful everyday Hindi (हिन्दी). Keep medicine names clear in parentheses if helpful.';
    case 'en':
      return 'Respond in clear, simple everyday English.';
    case 'ur':
      return 'Respond in easy, warm Roman Urdu (natural Pakistani/Indian family language in English letters, keeping common medicine names like Paracetamol, ORS, Blood Pressure clear).';
    default:
      return fallbackLang === 'en'
        ? 'Respond in clear, simple everyday English.'
        : 'Respond in easy, warm Roman Urdu (or match the exact language the user spoke/typed if clearly different).';
  }
}

const REPLY_SCHEMA = {
  type: 'object',
  properties: {
    answer: {
      type: 'string',
      description: 'Warm, clear, easy-to-understand direct answer in the requested language covering ANY health concern in the world.',
    },
    detectedLanguage: {
      type: 'string',
      description: 'Human-readable name of the language you replied in (e.g. "Roman Urdu", "اردو", "Punjabi", "हिन्दी", "English", "Arabic", "Spanish").',
    },
    isRtl: {
      type: 'boolean',
      description: 'True if the reply is written primarily in a right-to-left script (Urdu script, Shahmukhi Punjabi, Arabic, Pashto, Sindhi, Persian).',
    },
    desiOption: {
      type: 'string',
      description: 'Authentic, safe, genuinely effective traditional / Desi / home care guidance worldwide for this condition (2-3 clear sentences).',
    },
    angreziOption: {
      type: 'string',
      description: 'Evidence-based modern/allopathic medicine guidance: what medicine(s) help, what they do, how/when to take, and whether Rx prescription is required (2-4 clear sentences).',
    },
    summarySpeech: {
      type: 'string',
      description: 'Short 2-3 sentence spoken summary in the same language for reading aloud clearly.',
    },
    safetyNote: {
      type: 'string',
      description: 'Important safety caution and red-flag symptoms when to see a doctor or hospital emergency immediately.',
    },
    suggestedPhoto: {
      type: 'string',
      enum: ['hero', 'herbs', 'turmeric', 'pharmacy', 'family'],
      description: 'Best matching photo category: turmeric (warm milk/honey/ginger/cough), herbs (saunf/ajwain/gas/stomach/spices/tea), pharmacy (modern tablets/syrups/inhaler/creams/drops/first aid/ORS), family (daily nutrition/kids/elders/pregnancy/sleep/stress), hero (general overview).',
    },
    practicalSteps: {
      type: 'array',
      description: '3 to 5 crystal-clear, practical, numbered steps showing EXACTLY how to do or take this safely.',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Short step title (3-6 words).' },
          instruction: { type: 'string', description: 'Very simple physical instruction like showing a family member.' },
          timingOrAmount: { type: 'string', description: 'Exact measure or timing (e.g., "1 cup", "15 sec", "After meals").' },
          visualType: {
            type: 'string',
            enum: ['water', 'measure', 'boil', 'wait', 'drink', 'food', 'rest', 'warning', 'doctor', 'rub', 'steam', 'gargle'],
          },
          tip: { type: 'string', description: 'One helpful easy-to-remember tip for this step.' },
        },
        required: ['title', 'instruction', 'timingOrAmount', 'visualType', 'tip'],
      },
    },
    followUpSuggestions: {
      type: 'array',
      description: '2 to 3 short natural follow-up questions in the SAME language the user might ask next.',
      items: { type: 'string' },
    },
  },
  required: [
    'answer',
    'detectedLanguage',
    'isRtl',
    'desiOption',
    'angreziOption',
    'summarySpeech',
    'safetyNote',
    'suggestedPhoto',
    'practicalSteps',
    'followUpSuggestions',
  ],
};

app.post('/api/ai/ask', async (req: Request, res: Response) => {
  try {
    const { question, lang, aiLangMode, practicalMode, context, history } = req.body ?? {};

    if (!question || typeof question !== 'string' || !question.trim()) {
      res.status(400).json({ error: 'Sawal likhein ya bol kar poochein.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key configure nahi hai. Settings > Secrets panel mein GEMINI_API_KEY check karein.',
      });
      return;
    }

    const replyLangInstruction = resolveLanguageInstruction(aiLangMode, lang);

    const contextBlock =
      context && typeof context.title === 'string'
        ? `\nCURRENT ITEM USER IS VIEWING:\nType: ${context.type === 'angrezi' ? 'Angrezi Medicine' : 'Desi Home Remedy'}\nTitle: ${context.title}\nSummary: ${String(context.summary || '')}\n`
        : '';

    const historyText = Array.isArray(history) && history.length > 0
      ? `\nRECENT CONVERSATION:\n${history
          .slice(-4)
          .map((h) => `${h.role === 'user' ? 'User' : 'Guide'}: ${String(h.text || '').slice(0, 300)}`)
          .join('\n')}\n`
      : '';

    const systemInstruction = `You are ShifaGuide AI — a comprehensive, calm, medically responsible WORLDWIDE family health guide covering EVERY common & chronic health topic (Desi/Unani/Ayurveda/traditional home care, Modern Allopathic medicine, First Aid, Dental, Eye/Ear, Skin, Fungal, Women/Pregnancy, Child Care, Senior Care, Mental Wellness, Asthma, Heart/BP, Diabetes, Infections, Kidney/UTI, Piles, Migraine, etc.).

LANGUAGE INSTRUCTION: ${replyLangInstruction}

STRICT MEDICAL SAFETY RULES:
1. Give ONLY accurate, genuinely effective, safe advice. Never invent dangerous totkas, steroids-in-herbs, or false miracle cures.
2. ALWAYS include BOTH:
   - desiOption: Safe, supportive traditional/home care from South Asia or global evidence-based home care.
   - angreziOption: Evidence-based modern medicine guidance explaining what it does, how to take it, when to take it, and explicitly stating "Rx / Doctor prescription required" for antibiotics (Amoxicillin, etc.), BP (Amlodipine), diabetes (Metformin), asthma inhalers, steroids, or strong drugs.
3. Never give honey to babies under 1 year old (botulism risk).
4. Never advise Brufen/Ibuprofen/Ponstan/Aspirin if Dengue fever is suspected (bleeding risk).
5. Remind patients: Paracetamol must never be doubled across combo cold/flu meds; children's liquid doses depend on body weight using proper dosing spoons/droppers.
6. Never drop oil/garlic/lemon inside ears or eyes; never apply turmeric/soil/butter on open wounds or fresh burns; never use steroid creams on fungal ringworm (daad).
7. Never advise stopping prescribed BP, heart, asthma, or diabetes medications in favor of home remedies.
8. Clearly flag emergency red-flag symptoms (chest pain, breathing trouble, fever >103°F, infant <3m fever, snake/dog bite, severe dehydration, blood in stool/urine, stroke signs) in safetyNote.
9. ${practicalMode ? 'The user asked for a PRACTICAL step-by-step demonstration because they still did not understand. Break it down ultra-simply as if guiding an elderly parent or caregiver step by step with exact cup/spoon measures, temperatures, and pauses.' : 'Keep answer warm and clear (3-5 short sentences), populate both desiOption and angreziOption clearly, and include crisp practicalSteps.'}`;

    const prompt = `${contextBlock}${historyText}\nUser Question: ${question.trim()}`;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: REPLY_SCHEMA,
      },
      store: false,
    });

    const jsonStr = interaction.output_text?.trim();
    if (!jsonStr) {
      res.status(502).json({ error: 'AI se jawab nahi mila. Dobara koshish karein.' });
      return;
    }

    const parsed = JSON.parse(jsonStr);
    res.json({ reply: parsed });
  } catch (err) {
    const info = getReadableErrorMessage(err);
    console.error('[api/ai/ask] Error:', err);
    res.status(info.status).json({ error: info.message });
  }
});

app.post('/api/ai/transcribe', async (req: Request, res: Response) => {
  try {
    const { audioBase64, mimeType, forSearch } = req.body ?? {};
    if (!audioBase64 || typeof audioBase64 !== 'string') {
      res.status(400).json({ error: 'Audio recording nahi mili.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key configure nahi hai. Settings > Secrets panel mein GEMINI_API_KEY check karein.',
      });
      return;
    }

    const cleanMime =
      typeof mimeType === 'string' && mimeType.startsWith('audio/')
        ? mimeType.split(';')[0]
        : 'audio/webm';

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.5-transcribe',
      input: [
        {
          type: 'audio',
          data: audioBase64,
          mime_type: cleanMime,
        },
        {
          type: 'text',
          text: 'Transcribe this spoken audio accurately in whatever language the speaker used (Urdu, Punjabi, Hindi, Pashto, Sindhi, Saraiki, Arabic, English, Bengali, Spanish, French, Turkish, Persian, or ANY world language). Keep the original script or natural phrasing clearly. Return ONLY the transcribed text with zero commentary.',
        },
      ],
      store: false,
    });

    const text = interaction.output_text?.trim() || '';
    if (!text) {
      res.status(422).json({ error: 'Aawaz saaf sunai nahi di. Dobara bol kar koshish karein.' });
      return;
    }

    // For main search bar: also extract 1-2 simple English/Roman-Urdu symptom keywords so local cards filter seamlessly even when spoken in Urdu script, Punjabi, Arabic, etc.
    let searchKeyword = text;
    if (forSearch) {
      try {
        const kwInteraction = await ai.interactions.create({
          model: 'gemini-helium',
          input: `Extract ONLY 1 to 2 simple lowercase medical symptom or medicine keywords in English/Roman Urdu (e.g. "fever", "cough", "stomach", "gas", "headache", "toothache", "ear", "eye", "diabetes", "bp", "asthma", "fungal", "cut", "burn", "pain", "allergy", "diarrhea", "piles", "uti", "migraine", "stress", "panadol", "ors") from this spoken phrase: "${text}". Reply with ONLY the keyword(s) separated by a space, nothing else.`,
          generation_config: { thinking_level: 'minimal' },
          store: false,
        });
        const kw = kwInteraction.output_text?.trim();
        if (kw && kw.length < 60) {
          searchKeyword = kw;
        }
      } catch {
        // Fallback gracefully to the transcribed text
      }
    }

    res.json({ text, searchKeyword });
  } catch (err) {
    const info = getReadableErrorMessage(err);
    console.error('[api/ai/transcribe] Error:', err);
    res.status(info.status).json({ error: info.message });
  }
});

function pickSpeechLocale(aiLangMode?: string, text?: string): string {
  if (aiLangMode === 'en') return 'en-US';
  if (aiLangMode === 'ur-script') return 'ur-PK';
  if (aiLangMode === 'pa') return 'pa-IN';
  if (aiLangMode === 'hi') return 'hi-IN';

  // Auto-detect script from text
  if (text) {
    if (/[\u0600-\u06FF]/.test(text)) return 'ur-PK'; // Urdu / Arabic / Persian / Pashto / Shahmukhi
    if (/[\u0A00-\u0A7F]/.test(text)) return 'pa-IN'; // Punjabi Gurmukhi
    if (/[\u0900-\u097F]/.test(text)) return 'hi-IN'; // Hindi Devanagari
  }
  return 'en-IN';
}

app.post('/api/ai/tts', async (req: Request, res: Response) => {
  try {
    const { text, lang, aiLangMode } = req.body ?? {};
    if (!text || typeof text !== 'string' || !text.trim()) {
      res.status(400).json({ error: 'Sunane ke liye text maujood nahi.' });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'API key configure nahi hai. Settings > Secrets panel mein GEMINI_API_KEY check karein.',
      });
      return;
    }

    const clipped = text.trim().slice(0, 950);
    const speechLocale = pickSpeechLocale(aiLangMode || (lang === 'en' ? 'en' : 'auto'), clipped);
    const speechStyle =
      speechLocale === 'en-US'
        ? 'Warm, calm, reassuring family doctor explaining clearly and gently'
        : 'Warm, calm, respectful guide speaking clearly and slowly in the exact language of the text';

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: clipped,
          annotations: [
            {
              type: 'speech_metadata',
              style: speechStyle,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: speechLocale,
            voice: 'Kore',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: 'Audio generate nahi ho saka.' });
      return;
    }

    res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
    });
  } catch (err) {
    const info = getReadableErrorMessage(err);
    console.error('[api/ai/tts] Error:', err);
    res.status(info.status).json({ error: info.message });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ShifaGuide server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
