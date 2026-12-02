export type LayoutVariant = "centered" | "split" | "spotlight";

export type IconKey =
  | "zap"
  | "tv"
  | "film"
  | "trophy"
  | "shield"
  | "headphones"
  | "laptop"
  | "smartphone"
  | "wifi"
  | "layers"
  | "clock"
  | "sparkles";

export interface FaqItem {
  q: string;
  a: string;
}

export interface BenefitItem {
  icon: IconKey;
  title: string;
  desc: string;
}

export interface StepItem {
  n: string;
  title: string;
  desc: string;
}

export interface PlanItem {
  id: string;
  name: string;
  price: string;
  period: string;
  note?: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export interface ExtraPageBlock {
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface ExtraPageData {
  slug: string;
  label: string;
  title: string;
  seoTitle: string;
  description: string;
  lead: string;
  keyword: string;
  blocks: ExtraPageBlock[];
  faq: FaqItem[];
}

export interface NicheHighlightCard {
  label: string;
  value: string;
  detail: string;
}

export interface SiteConfig {
  repo: string;
  domain: string;
  siteUrl: string;
  brandName: string;
  shortName: string;
  tagline: string;
  homeTitle: string;
  homeDescription: string;
  themeColor: string;
  layoutVariant: LayoutVariant;
  whatsappPhone: string;
  whatsappFormatted: string;
  whatsappDefaultKeyword: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleHighlight: string;
  heroTitleEnd: string;
  heroLead: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroAlt: string;
  heroSpecs: NicheHighlightCard[];
  ratingCount: string;
  reviewCount: string;
  benefitsEyebrow: string;
  benefitsTitleStart: string;
  benefitsTitleHighlight: string;
  benefitsDescription: string;
  benefits: BenefitItem[];
  nicheEyebrow: string;
  nicheTitle: string;
  nicheDescription: string;
  nicheCards: NicheHighlightCard[];
  plansEyebrow: string;
  plansTitle: string;
  plansDescription: string;
  planFeatures: string[];
  plans: PlanItem[];
  stepsEyebrow: string;
  stepsTitle: string;
  steps: StepItem[];
  fullSteps: StepItem[];
  ctaTitleStart: string;
  ctaTitleHighlight: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  homeFaqTitle: string;
  homeFaq: FaqItem[];
  extraFaq: FaqItem[];
  testeEyebrow: string;
  testeTitleStart: string;
  testeTitleHighlight: string;
  testeDescription: string;
  testeIncludes: string[];
  testeSteps: string[];
  footerSummary: string;
  legalNotice: string;
  extraPages: ExtraPageData[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  lead: string;
  image: string;
  imageAlt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  sections: BlogSection[];
  faq: FaqItem[];
}
