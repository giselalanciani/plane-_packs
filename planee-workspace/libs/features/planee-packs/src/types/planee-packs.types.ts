export type PlaneePackId = 'esencial' | 'experiencia' | 'signature';

export interface HeroSectionContent {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  microcopy: string[];
}

export interface IncludesSectionContent {
  title: string;
  description: string;
  items: string[];
}

export interface PackContent {
  id: PlaneePackId;
  name: string;
  description: string;
  includes: string[];
  ctaLabel: string;
  accent: 'gold' | 'warm' | 'violet';
  isPopular?: boolean;
}

export interface PacksSectionContent {
  title: string;
  packs: PackContent[];
}

export interface ExamplesSectionContent {
  title: string;
  description: string;
  cards: Array<{
    title: string;
    subtitle: string;
    buttonLabel: string;
    tone: 'gold' | 'violet' | 'sunset';
  }>;
}

export interface StepsSectionContent {
  title: string;
  steps: Array<{
    title: string;
    description: string;
  }>;
}

export interface DifferentialSectionContent {
  title: string;
  description: string;
  items: string[];
}

export interface FinalCtaSectionContent {
  title: string;
  description: string;
  button: string;
}

export interface FooterSectionContent {
  brandText: string;
  links: string[];
  copyright: string;
}

export interface PlaneePacksLandingContent {
  hero: HeroSectionContent;
  includes: IncludesSectionContent;
  packs: PacksSectionContent;
  examples: ExamplesSectionContent;
  steps: StepsSectionContent;
  differential: DifferentialSectionContent;
  finalCta: FinalCtaSectionContent;
  footer: FooterSectionContent;
}

export interface PlaneePacksService {
  getLandingContent: () => PlaneePacksLandingContent;
}

export interface PlaneePacksViewModel {
  content: PlaneePacksLandingContent;
  selectedPackId: PlaneePackId;
  selectPack: (packId: PlaneePackId) => void;
}
