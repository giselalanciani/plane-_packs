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
    eyebrow: 'Diseño digital y desarrollo web',
    title: 'Creamos experiencias digitales que impulsan tu marca al siguiente nivel',
    description:
      'Diseño estratégico, desarrollo moderno y atención al detalle en cada proyecto.',
    primaryCtaLabel: 'Explorar Proyectos',
    primaryCtaHref: '#proyectos',
    secondaryCtaLabel: 'Conocer servicios',
    secondaryCtaHref: '#servicios',
    previewImageSrc: '/legacy/assets/hero_image2.png',
    previewImageAlt: 'Mockup de proyecto destacado de Planee Studio',
    bgSrc: '/legacy/assets/backgroun_hero3.jpg',
  },
  services: {
    title: 'Lo que construimos para vos',
    description:
      'Cada proyecto es una solución a medida: diseño con intención y resultados que se pueden medir.',
    items: [
      {
        id: 'diseno',
        kicker: 'Diseño',
        title: 'Diseño profesional',
        description:
          'Estructura visual y textos optimizados. Diseño personalizado.',
      },
      {
        id: 'hosting',
        kicker: 'Infraestructura',
        title: 'Hosting + SSL incluidos',
        description:
          'Tu sitio alojado y seguro.',
      },
      {
        id: 'whatsapp',
        kicker: 'Integración',
        title: 'WhatsApp integrado',
        description:
          'Contacto inmediato con clientes.',
      },
      {
        id: 'seo',
        kicker: 'Visibilidad',
        title: 'SEO optimizado',
        description:
          'Optimización para que tu landing pueda encontrarse en Google.',
      },
      {
        id: 'qr',
        kicker: 'Acceso',
        title: 'QR personalizado',
        description:
          'Código QR único para tu landing. Fácil acceso desde cualquier dispositivo.',
      },
    ],
  },
  events: {
    eyebrow: 'EVENTOS',
    title: 'Invitaciones digitales premium',
    description:
      'Creamos experiencias interactivas para eventos con diseño elegante, confirmación de asistencia integrada y una presentación moderna que anticipa lo que va a suceder.',
    card: {
      eyebrow: 'INVITACIONES DIGITALES',
      title: 'Experiencia digital para eventos',
      subtitle: 'Invitación digital interactiva con confirmación de asistencia integrada, organización de invitados en tiempo real y experiencia elegante para eventos.',
      features: [
        'Confirmación de asistencia automática',
        'Organización de invitados en tiempo real',
        'Mensajes interactivos',
        'Música, galería y detalles del evento',
      ],
      footnote: 'Todo en un solo link, fácil de compartir.',
      primaryCta: {
        label: 'Ver ejemplo real',
        href: 'https://invitacion-boda-planee-studio.web.app/boda/',
      },
    },
    features: [
      { id: 'confirmacion', label: 'Confirmación automática' },
      { id: 'invitados', label: 'Lista de invitados organizada' },
      { id: 'diseno', label: 'Diseño personalizado' },
      { id: 'acceso', label: 'Acceso desde cualquier dispositivo' },
    ],
    secondaryCtaQuestion: '¿Organizando un evento?',
    secondaryCta: {
      label: 'Ver invitaciones',
      href: 'https://invitacion-boda-planee-studio.web.app/boda/',
    },
  },
  projects: {
    title: 'Trabajo real, resultados reales',
    description:
      'Proyectos publicados que combinan identidad visual sólida con tecnología de punta.',
    items: [
      {
        id: 'boda',
        category: 'Eventos',
        title: 'Invitación digital para eventos',
        description:
          'Invitación digital interactiva con confirmación de asistencia integrada, organización de invitados en tiempo real y experiencia elegante para eventos.',
        href: 'https://invitacion-boda-planee-studio.web.app/boda/',
        imageSrc: '/legacy/assets/screen_boda.jpg',
        imageAlt: 'Vista de proyecto Invitación digital para eventos',
        year: '2025',
      },
      {
        id: 'cnmp',
        category: 'Institucional',
        title: 'Club Náutico Mar del Plata',
        description:
          'Landing con foco comercial: navegación rápida, jerarquía visual clara y llamadas a la acción que convierten.',
        href: 'https://app-cnmp.web.app/',
        imageSrc: '/legacy/assets/screen_nautico.jpg',
        imageAlt: 'Vista de proyecto Club Náutico Mar del Plata',
        year: '2025',
      },
      {
        id: 'flamenco',
        category: 'Shows & Arte',
        title: 'Gala de Flamenco',
        description:
          'Experiencia visual inmersiva para eventos únicos. Identidad artística que captura la esencia del espectáculo.',
        href: 'https://alejandro-cristobal.web.app/gala-flamenco/',
        imageSrc: '/legacy/assets/screen_flamenco.jpg',
        imageAlt: 'Vista de proyecto Gala de Flamenco',
        year: '2024',
      },
    ],
  },
  faq: {
    title: 'Preguntas',
    description:
      'Respondemos lo que más nos preguntan antes de arrancar.',
    items: [
      {
        id: 'qr',
        question: '¿Cómo funciona el QR personalizado?',
        answer:
          'Creamos un código QR único que dirige directamente a tu landing page. Es perfecto para imprimir en tarjetas, flyers, carteles o displays. Tus clientes solo necesitan escanear el código con su celular para acceder instantáneamente a tu sitio web.',
      },
      {
        id: 'includes',
        question: '¿Qué incluye el servicio?',
        answer:
          'Diseño profesional personalizado, desarrollo responsive, hosting + SSL, integración con WhatsApp, SEO optimizado, y 2-3 rondas de revisión incluidas.',
      },
      {
        id: 'technical',
        question: '¿Necesito conocimientos técnicos?',
        answer:
          'No, para nada. Nosotros nos encargamos de todo lo técnico: diseño, desarrollo, hosting, configuración y lanzamiento. Solo necesitás proporcionarnos tu contenido y aprobación.',
      },
      {
        id: 'post-launch',
        question: '¿Qué pasa después del lanzamiento?',
        answer:
          'Incluimos soporte post-lanzamiento durante 30 días para cambios menores. Tu landing queda completamente funcional y en línea. Si necesitás actualizaciones mayores después, podemos cotizarlas por separado.',
      },
    ],
  },
  contact: {
    title: 'Trabajemos Juntos',
    description:
      '¿Tenés un proyecto en mente? Escribinos y hagamos realidad tu presencia digital.',
    whatsappLabel: 'Escribinos por WhatsApp',
    whatsappHref:
      'https://wa.me/5492235691133?text=Hola%2C%20quiero%20consultar%20por%20una%20landing%20web',
    email: 'hola@planeestudio.com',
  },
  footer: {
    brand: 'Planee Studio',
    tagline: 'Diseño estratégico y experiencias digitales.',
    secondaryTagline: 'También creamos invitaciones digitales para eventos.',
    location: 'Hecho en Mar del Plata, Argentina',
    rights: '© 2026 Planeé Studio',
    socials: [
      { id: 'instagram', label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
      { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
      { id: 'twitter', label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    ],
    ctaBanner: {
      question: '¿Organizando un evento?',
      description: 'Creamos invitaciones digitales elegantes, modernas y fáciles de compartir.',
      ctaLabel: 'Solicitar invitación',
      ctaHref:
        'https://wa.me/5492235691133?text=Hola%2C%20quiero%20consultar%20por%20una%20invitaci%C3%B3n%20digital',
    },
    servicesColumn: {
      label: 'Servicios',
      items: [
        { label: 'Landing pages', href: '#servicios' },
        { label: 'Diseño web', href: '#servicios' },
        { label: 'Desarrollo', href: '#servicios' },
      ],
    },
    eventsColumn: {
      label: 'Eventos',
      items: [
        { label: 'Invitaciones digitales', href: '#eventos' },
        { label: 'RSVP automático', href: '#eventos' },
        { label: 'Experiencias interactivas', href: '#eventos' },
      ],
      cta: {
        label: 'Ver ejemplos',
        href: 'https://invitacion-boda-planee-studio.web.app/boda/',
      },
    },
    contactColumn: {
      label: 'Contacto',
      items: [
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          href: 'https://wa.me/5492235691133',
          icon: 'whatsapp',
        },
        {
          id: 'instagram',
          label: 'Instagram',
          href: 'https://instagram.com/planee.studio',
          icon: 'instagram',
        },
      ],
    },
  },
  legacyLabel: 'Ver versión legada',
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
