export type Lang = 'fr' | 'ar' | 'en';

export type PageId = 'home' | 'menu' | 'story' | 'visit';

export type CategoryId =
  | 'all'
  | 'salades'
  | 'mkilat'
  | 'poissons'
  | 'paella'
  | 'desserts';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface DishItem {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  name: LocalizedText;
  description: LocalizedText;
  price: string;
  image: string;
  featured?: boolean;
}

export interface HeroSlide {
  id: string;
  tabLabel: LocalizedText;
  line1: LocalizedText;
  line2: LocalizedText;
  line3: LocalizedText;
  line4: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}
