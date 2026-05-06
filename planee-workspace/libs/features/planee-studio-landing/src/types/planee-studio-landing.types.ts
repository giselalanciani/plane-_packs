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
  | 'diseno'
  | 'hosting'
  | 'whatsapp'
  | 'seo'
  | 'qr';

export type StudioProjectId = 'cnmp' | 'flamenco' | 'boda';

export type StudioEventFeatureId =
  | 'confirmacion'
  | 'invitados'
  | 'diseno'
  | 'acceso';

export interface StudioEventFeature {
  id: StudioEventFeatureId;
  label: string;
}

export interface StudioEventsContent {
  eyebrow: string;
  title: string;
  description: string;
  card: {
    eyebrow: string;
    title: string;
    subtitle: string;
    features: string[];
    footnote: string;
    primaryCta: {
      label: string;
      href: string;
    };
  };
  features: StudioEventFeature[];
  secondaryCtaQuestion: string;
  secondaryCta: {
    label: string;
    href: string;
  };
}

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
  /** Imagen de fondo con efecto parallax en el hero. */
  bgSrc?: string;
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
  /** Año de realización del proyecto para mostrar en la tarjeta. */
  year?: string;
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
  /** Email de contacto opcional para mostrar como enlace directo. */
  email?: string;
}

export type StudioSocialIcon = 'instagram' | 'linkedin' | 'twitter';

export interface StudioSocialItem {
  id: string;
  label: string;
  href: string;
  icon: StudioSocialIcon;
}

export type StudioContactIcon = 'whatsapp' | 'instagram' | 'email';

export interface StudioFooterContactItem {
  id: string;
  label: string;
  href: string;
  icon: StudioContactIcon;
}

export interface StudioFooterNavItem {
  label: string;
  href: string;
}

export interface StudioFooterCtaBanner {
  question: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface StudioFooterContent {
  brand: string;
  tagline: string;
  secondaryTagline: string;
  location: string;
  rights: string;
  socials: StudioSocialItem[];
  ctaBanner: StudioFooterCtaBanner;
  servicesColumn: { label: string; items: StudioFooterNavItem[] };
  eventsColumn: { label: string; items: StudioFooterNavItem[]; cta: StudioFooterNavItem };
  contactColumn: { label: string; items: StudioFooterContactItem[] };
}

export interface PlaneeStudioLandingContent {
  nav: StudioNavContent;
  hero: StudioHeroContent;
  services: StudioServicesContent;
  events: StudioEventsContent;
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
