export type Language = 'ur' | 'en';

export type AiLanguageMode = 'auto' | 'ur' | 'ur-script' | 'pa' | 'hi' | 'en';

export type Audience = 'all' | 'men' | 'women' | 'child' | 'elderly';

export type Category =
  | 'all'
  | 'fever_cold'
  | 'stomach'
  | 'pain_joints'
  | 'cough_throat'
  | 'energy_sleep'
  | 'skin_hair'
  | 'chronic_care'
  | 'eye_ear_dental'
  | 'first_aid'
  | 'urinary_infection'
  | 'mental_wellness';

export type ViewMode = 'split' | 'desi' | 'angrezi';

export interface BilingualText {
  ur: string;
  en: string;
}

export interface BilingualList {
  ur: string[];
  en: string[];
}

export interface DesiRemedy {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  audiences: Exclude<Audience, 'all'>[];
  category: Exclude<Category, 'all'>;
  image?: string;
  bestFor: BilingualText;
  ingredients: BilingualList;
  preparation: BilingualList;
  howToTake: BilingualText;
  whenToTake: BilingualText;
  whatItDoes: BilingualText;
  safetyCaution: BilingualText;
  avoidIf: BilingualText;
  prepTime: string;
  keywords: string[];
}

export interface AngreziMedicine {
  id: string;
  code: string;
  genericName: string;
  commonBrands: string;
  medicineClass: BilingualText;
  form: BilingualText;
  accessType: 'OTC' | 'Rx';
  audiences: Exclude<Audience, 'all'>[];
  category: Exclude<Category, 'all'>;
  whatItDoes: BilingualText;
  howToTake: BilingualText;
  whenToTake: BilingualText;
  adultDose: BilingualText;
  childDose: BilingualText;
  elderlyDose: BilingualText;
  sideEffects: BilingualText;
  warnings: BilingualText;
  neverMixWith: BilingualText;
  keywords: string[];
}

export interface SavedBookmark {
  id: string;
  type: 'desi' | 'angrezi';
  savedAt: string;
}
