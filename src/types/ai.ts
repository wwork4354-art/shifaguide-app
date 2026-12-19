import { Language } from './health';

export type VisualStepType =
  | 'water'
  | 'measure'
  | 'boil'
  | 'wait'
  | 'drink'
  | 'food'
  | 'rest'
  | 'warning'
  | 'doctor'
  | 'rub'
  | 'steam'
  | 'gargle';

export type PhotoKey = 'hero' | 'herbs' | 'turmeric' | 'pharmacy' | 'family';

export interface PracticalStep {
  title: string;
  instruction: string;
  timingOrAmount: string;
  visualType: VisualStepType;
  tip: string;
}

export interface AiStructuredReply {
  answer: string;
  detectedLanguage?: string;
  isRtl?: boolean;
  desiOption?: string;
  angreziOption?: string;
  summarySpeech: string;
  safetyNote: string;
  suggestedPhoto: PhotoKey;
  practicalSteps: PracticalStep[];
  followUpSuggestions: string[];
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  viaVoice?: boolean;
  reply?: AiStructuredReply;
  error?: string;
}

export interface AiContextInfo {
  type: 'desi' | 'angrezi';
  title: string;
  summary: string;
}

export interface AiAskRequest {
  question: string;
  lang: Language;
  aiLangMode?: string;
  practicalMode: boolean;
  context?: AiContextInfo | null;
  history?: { role: 'user' | 'assistant'; text: string }[];
}
