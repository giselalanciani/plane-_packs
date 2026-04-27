import { PlaneePacksLandingContent, PlaneePacksService } from '../types/planee-packs.types';

const LANDING_CONTENT: PlaneePacksLandingContent = {
  hero: {
    badge: 'Diseno digital premium',
    title: 'Invitaciones digitales que hacen que tu evento empiece antes',
    subtitle:
      'Disenos interactivos, modernos y listos para compartir en segundos. Elegi tu experiencia, personaliza los detalles y envia todo desde tu celular.',
    primaryCta: 'Ver ejemplos',
    secondaryCta: 'Elegir mi pack',
    microcopy: ['Entrega rapida', 'Facil de usar', '100% online'],
  },
  includes: {
    title: 'Todo lo que necesitas en un solo link',
    description:
      'Olvidate de las invitaciones tradicionales. Con Planee, tus invitados reciben una experiencia completa, clara y organizada.',
    items: [
      'Invitacion digital interactiva',
      'Ubicacion con acceso directo a mapa',
      'Confirmacion de asistencia (RSVP)',
      'Secciones personalizadas segun tu evento',
      'Acceso desde cualquier dispositivo',
    ],
  },
  packs: {
    title: 'Elegi como queres vivir tu evento',
    packs: [
      {
        id: 'esencial',
        name: 'PACK ESENCIAL',
        description:
          'Simple, elegante y directo. Ideal para resolver todo de forma rapida.',
        includes: [
          'Invitacion digital personalizada',
          'Datos del evento',
          'Boton de ubicacion',
          'Confirmacion via WhatsApp',
        ],
        ctaLabel: 'Elegir Esencial',
        accent: 'gold',
      },
      {
        id: 'experiencia',
        name: 'PACK EXPERIENCIA',
        description: 'Mas interaccion, mas diseno, mas presencia.',
        includes: [
          'Todo lo del pack Esencial',
          'Galeria de fotos o video',
          'Cuenta regresiva al evento',
          'Confirmacion con formulario organizado',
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
          'Animaciones y diseno avanzado',
          'Gestion de invitados mas completa',
        ],
        ctaLabel: 'Elegir Signature',
        accent: 'violet',
      },
    ],
  },
  examples: {
    title: 'Asi se ve tu invitacion',
    description:
      'Cada evento es unico. Explora algunos ejemplos reales y visualiza el tuyo.',
    buttons: ['Ver invitacion 15 anos', 'Ver casamiento', 'Ver cumple infantil'],
  },
  steps: {
    title: 'Listo en pocos pasos',
    steps: [
      {
        title: 'Elegis tu pack',
        description: 'Selecciona la opcion que mejor se adapte a tu evento',
      },
      {
        title: 'Completas los datos',
        description: 'Nos envias la informacion y detalles',
      },
      {
        title: 'Recibis tu invitacion',
        description: 'Lista para compartir con todos tus invitados',
      },
    ],
  },
  differential: {
    title: 'Mas que una invitacion',
    description:
      'No se trata solo de invitar. Se trata de generar una experiencia desde el primer momento.',
    items: [
      'Diseno moderno y adaptable',
      'Experiencia optimizada para celular',
      'Organizacion de invitados simplificada',
      'Imagen mas profesional de tu evento',
    ],
  },
  finalCta: {
    title: 'Tu evento empieza aca',
    description:
      'Elegi tu pack y empeza a compartir tu invitacion hoy mismo.',
    button: 'Elegir mi pack',
  },
  footer: {
    brandText: 'Planee Studio - Diseno digital para experiencias que se comparten',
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
