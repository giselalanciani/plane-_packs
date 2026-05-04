import {
  PlaneeStudioLandingContent,
  PlaneeStudioLandingService,
} from '../types/planee-studio-landing.types';

const STUDIO_CONTENT: PlaneeStudioLandingContent = {
  nav: {
    brand: 'Planee Studio',
    ctaLabel: 'Hablemos',
    ctaHref: '#contacto',
    items: [
      { id: 'servicios', label: 'Servicios', href: '#servicios' },
      { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
      { id: 'preguntas', label: 'FAQ', href: '#preguntas' },
      { id: 'contacto', label: 'Contacto', href: '#contacto' },
    ],
  },
  hero: {
    eyebrow: 'Planee Studio',
    title: 'Diseno digital y desarrollo web orientado a conversion',
    description:
      'Migramos la landing a React + Tailwind con arquitectura escalable para evolucionar por secciones sin deuda tecnica.',
    primaryCtaLabel: 'Contame tu idea',
    primaryCtaHref: '#contacto',
    secondaryCtaLabel: 'Ver ejemplos reales',
    secondaryCtaHref: '#proyectos',
    previewImageSrc: '/legacy/assets/hero_image2.png',
    previewImageAlt: 'Mockup de proyecto destacado de Planee Studio',
  },
  services: {
    title: 'Servicios pensados para resultados medibles',
    description:
      'Cada bloque queda desacoplado para que puedas iterar contenido, SEO y conversion sin tocar la arquitectura central.',
    items: [
      {
        id: 'landing-pages',
        kicker: 'Diseno',
        title: 'Landing pages de alto impacto',
        description:
          'Estructura narrativa y visual centrada en objetivos de negocio concretos.',
      },
      {
        id: 'web-development',
        kicker: 'Implementacion',
        title: 'Desarrollo web profesional',
        description:
          'Base tecnica mantenible con React, TypeScript estricto y separacion por capas.',
      },
      {
        id: 'qr-integration',
        kicker: 'Canales',
        title: 'Integracion QR',
        description:
          'Acceso instantaneo desde material fisico a experiencias digitales optimizadas.',
      },
      {
        id: 'seo-optimization',
        kicker: 'Visibilidad',
        title: 'SEO tecnico y performance',
        description:
          'Estructura semantica y velocidad para mejorar indexacion y conversion.',
      },
    ],
  },
  projects: {
    title: 'Casos reales activos',
    description:
      'Mostramos referencias publicadas para validar la direccion estetica y funcional de la migracion.',
    items: [
      {
        id: 'cnmp',
        category: 'Productos y Marcas',
        title: 'Club Nautico Mar del Plata',
        description:
          'Landing con enfoque comercial para navegacion rapida y presentacion de marca.',
        href: 'https://app-cnmp.web.app/',
        imageSrc: '/legacy/assets/screen_nautico.jpg',
        imageAlt: 'Vista de proyecto Club Nautico Mar del Plata',
      },
      {
        id: 'flamenco',
        category: 'Shows y Arte',
        title: 'Gala de Flamenco',
        description:
          'Experiencia visual inmersiva para eventos con identidad artistica.',
        href: 'https://alejandro-cristobal.web.app/gala-flamenco/',
        imageSrc: '/legacy/assets/screen_flamenco.jpg',
        imageAlt: 'Vista de proyecto Gala de Flamenco',
      },
      {
        id: 'boda',
        category: 'Fiestas y Eventos',
        title: 'Invitacion Digital Premium',
        description:
          'Flujo de invitacion enfocado en comunicacion clara y conversion de asistencia.',
        href: 'https://invitacion-boda-planee-studio.web.app/boda/',
        imageSrc: '/legacy/assets/screen_boda.jpg',
        imageAlt: 'Vista de proyecto Invitacion Digital Premium',
      },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes para iniciar rapido',
    description:
      'Documentamos decisiones clave para acelerar aprobaciones y reducir incertidumbre en cada entrega.',
    items: [
      {
        id: 'qr',
        question: 'Como funciona el QR personalizado?',
        answer:
          'Creamos un QR unico que lleva a la landing publicada para facilitar acceso desde piezas impresas.',
      },
      {
        id: 'includes',
        question: 'Que incluye el servicio?',
        answer:
          'Incluye diseno, desarrollo responsive, configuracion de hosting y optimizacion SEO inicial.',
      },
      {
        id: 'technical',
        question: 'Necesito conocimientos tecnicos para administrarla?',
        answer:
          'No. La estructura queda preparada para mantener contenido sin tocar logica critica.',
      },
      {
        id: 'post-launch',
        question: 'Que pasa luego de publicar?',
        answer:
          'Seguimos con iteraciones por seccion, pruebas A/B y mejoras de performance por etapas.',
      },
    ],
  },
  contact: {
    title: 'Lista para lanzar tu landing?',
    description:
      'Coordinemos el alcance de la siguiente iteracion y prioricemos las secciones de mayor impacto.',
    whatsappLabel: 'Escribirme por WhatsApp',
    whatsappHref:
      'https://wa.me/5492235691133?text=Hola%2C%20quiero%20consultar%20por%20una%20landing%20web',
  },
  footer: {
    brand: 'Planee Studio',
    location: 'Mar del Plata, Argentina',
    rights: '© 2026 Planee Studio',
  },
  legacyLabel: 'Ver version legada',
  legacyPreviewPath: '/legacy/index.html',
};

/**
 * Entrega contenido estable para la feature de Planee Studio Landing.
 * @returns Contenido listo para componer la experiencia inicial.
 */
export function getPlaneeStudioLandingContent(): PlaneeStudioLandingContent {
  return STUDIO_CONTENT;
}

export const planeeStudioLandingService: PlaneeStudioLandingService = {
  getContent: getPlaneeStudioLandingContent,
};
