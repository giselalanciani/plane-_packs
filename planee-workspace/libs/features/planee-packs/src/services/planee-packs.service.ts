import { PlaneePacksLandingContent, PlaneePacksService } from '../types/planee-packs.types';

const LANDING_CONTENT: PlaneePacksLandingContent = {
  hero: {
    badge: 'Diseño digital premium',
    title: 'Invitaciones digitales que hacen que tu evento empiece antes',
    subtitle:
      'Diseños interactivos, modernos y listos para compartir en segundos. Elegí tu experiencia, personalizá los detalles y enviá todo desde tu celular.',
    primaryCta: 'Ver ejemplos',
    secondaryCta: 'Elegir mi pack',
    microcopy: ['Entrega rápida', 'Fácil de usar', '100% online'],
  },
  includes: {
    title: 'Todo lo que necesitás en un solo link',
    description:
      'Olvidate de las invitaciones tradicionales. Con Planee, tus invitados reciben una experiencia completa, clara y organizada.',
    items: [
      'Invitación digital interactiva',
      'Ubicación con acceso directo a mapa',
      'Confirmación de asistencia (RSVP)',
      'Secciones personalizadas según tu evento',
      'Acceso desde cualquier dispositivo',
    ],
  },
  packs: {
    title: 'Elegí cómo querés vivir tu evento',
    packs: [
      {
        id: 'esencial',
        name: 'PACK ESENCIAL',
        description:
          'Simple, elegante y directo. Ideal para resolver todo de forma rápida.',
        includes: [
          'Invitación digital personalizada',
          'Datos del evento',
          'Botón de ubicación',
          'Confirmación vía WhatsApp',
        ],
        ctaLabel: 'Elegir Esencial',
        accent: 'gold',
      },
      {
        id: 'experiencia',
        name: 'PACK EXPERIENCIA',
        description: 'Más interacción, más diseño, más presencia.',
        includes: [
          'Todo lo del pack Esencial',
          'Galería de fotos o video',
          'Cuenta regresiva al evento',
          'Confirmación con formulario organizado',
        ],
        ctaLabel: 'Elegir Experiencia',
        accent: 'warm',
        isPopular: true,
      },
      {
        id: 'signature',
        name: 'PACK SIGNATURE',
        description: 'Una experiencia completa, pensada para destacar.',
        includes: [
          'Todo lo del pack Experiencia',
          'Secciones personalizadas (dress code, regalos, etc.)',
          'Animaciones y diseño avanzado',
          'Gestión de invitados más completa',
        ],
        ctaLabel: 'Elegir Signature',
        accent: 'violet',
      },
    ],
  },
  examples: {
    title: 'Así se ve tu invitación',
    description:
      'Cada evento es único. Explorá algunos ejemplos reales y visualizá el tuyo.',
    cards: [
      {
        title: '15 años',
        subtitle: 'Brillo, personalidad y una experiencia inolvidable.',
        buttonLabel: 'Ver invitación 15 años',
        tone: 'violet',
      },
      {
        title: 'Casamiento',
        subtitle: 'Sofisticación premium para una celebración elegante.',
        buttonLabel: 'Ver casamiento',
        tone: 'gold',
      },
      {
        title: 'Cumple infantil',
        subtitle: 'Color, juego y una invitación fácil de compartir.',
        buttonLabel: 'Ver cumple infantil',
        tone: 'sunset',
      },
    ],
  },
  steps: {
    title: 'Listo en pocos pasos',
    steps: [
      {
        title: 'Elegís tu pack',
        description: 'Seleccioná la opción que mejor se adapte a tu evento',
      },
      {
        title: 'Completás los datos',
        description: 'Nos enviás la información y detalles',
      },
      {
        title: 'Recibís tu invitación',
        description: 'Lista para compartir con todos tus invitados',
      },
    ],
  },
  differential: {
    title: 'Más que una invitación',
    description:
      'No se trata solo de invitar. Se trata de generar una experiencia desde el primer momento.',
    items: [
      'Diseño moderno y adaptable',
      'Experiencia optimizada para celular',
      'Organización de invitados simplificada',
      'Imagen más profesional de tu evento',
    ],
  },
  finalCta: {
    title: 'Tu evento empieza acá',
    description:
      'Elegí tu pack y empezá a compartir tu invitación hoy mismo.',
    button: 'Elegir mi pack',
  },
  footer: {
    brandText: 'Planeé Studio — Diseño digital para experiencias que se comparten',
    links: ['Ver ejemplos', 'Packs', 'Contacto'],
    copyright: '© Planee Studio',
  },
};

/**
 * Servicio de contenido de la landing comercial de Planee Studio.
 */
export const planeePacksService: PlaneePacksService = {
  /**
   * Devuelve el contenido editorial y comercial de la landing.
   * @returns Estructura de contenido para pintar todas las secciones.
   */
  getLandingContent() {
    return LANDING_CONTENT;
  },
};
