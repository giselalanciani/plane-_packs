export type StudioNavId =
  | 'inicio'
  | 'servicios'
  | 'proyectos'
  | 'preguntas'
  | 'contacto';

export interface StudioNavItem {
  id: StudioNavId;
  label: string;
  href: string;
}

export interface StudioNavContent {
  brand: string;
  ctaLabel: string;
  ctaHref: string;
  items: StudioNavItem[];
}

export type StudioServiceId =
  | 'landing-pages'
  | 'web-development'
  | 'qr-integration'
  | 'seo-optimization';

export type StudioProjectId = 'cnmp' | 'flamenco' | 'boda';

export type StudioFaqId =
  | 'qr'
  | 'includes'
  | 'technical'
  | 'post-launch';

export interface StudioServiceItem {
  id: StudioServiceId;
  kicker: string;
  title: string;
  description: string;
}

export interface StudioHeroContent {
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  previewImageSrc: string;
  previewImageAlt: string;
}

export interface StudioServicesContent {
  title: string;
  description: string;
  items: StudioServiceItem[];
}

export interface StudioProjectItem {
  id: StudioProjectId;
  category: string;
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export interface StudioProjectsContent {
  title: string;
  description: string;
  items: StudioProjectItem[];
}

export interface StudioFaqItem {
  id: StudioFaqId;
  question: string;
  answer: string;
}

export interface StudioFaqContent {
  title: string;
  description: string;
  items: StudioFaqItem[];
}

export interface StudioContactContent {
  title: string;
  description: string;
  whatsappLabel: string;
  whatsappHref: string;
}

export interface StudioFooterContent {
  brand: string;
  location: string;
  rights: string;
}

export interface PlaneeStudioLandingContent {
  nav: StudioNavContent;
  hero: StudioHeroContent;
  services: StudioServicesContent;
  projects: StudioProjectsContent;
  faq: StudioFaqContent;
  contact: StudioContactContent;
  footer: StudioFooterContent;
  legacyLabel: string;
  legacyPreviewPath: string;
}

export interface PlaneeStudioLandingService {
  getContent(): PlaneeStudioLandingContent;
}

export type PlaneeStudioLandingViewModel = PlaneeStudioLandingContent;
