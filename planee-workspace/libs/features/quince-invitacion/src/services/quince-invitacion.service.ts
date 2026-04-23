import {
  QuinceEventInfo,
  QuinceGuestMessage,
  QuinceMessagePayload,
  QuinceInvitationService,
  QuinceRsvpPayload,
} from '../types/quince-invitacion.types';

const RSVP_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwjJwDRdSX1gb2vnrD6UgR22z2XFP0VqPgoX1cry5tW7QHKYub0nR5mQI7Ki_KlJNEL/exec';

/**
 * Envia un payload JSON al endpoint remoto.
 * @param payload Datos serializables para persistir en Apps Script.
 * @returns Respuesta cruda del endpoint.
 */
async function post(payload: unknown) {
  return fetch(RSVP_ENDPOINT, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify(payload),
  });
}

/**
 * Convierte distintos formatos de aprobación del backend a booleano.
 * Si no existe dato de aprobación, asume aprobado para listados públicos.
 * @param value Valor crudo devuelto por Apps Script.
 * @returns Estado booleano de aprobación.
 */
function normalizeApproval(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'number') {
    return value !== 0;
  }

  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();

    if (
      normalized === 'si' ||
      normalized === 'sí' ||
      normalized === 'true' ||
      normalized === '1' ||
      normalized === 'aprobado'
    ) {
      return true;
    }

    if (
      normalized === 'no' ||
      normalized === 'false' ||
      normalized === '0' ||
      normalized === 'pendiente'
    ) {
      return false;
    }
  }

  return true;
}

/**
 * Normaliza el arreglo de mensajes recibido desde Apps Script.
 * @param input Valor crudo recibido del endpoint.
 * @returns Colección tipada de mensajes.
 */
function normalizeMessages(input: unknown): QuinceGuestMessage[] {
  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .map((item, index) => {
      if (typeof item !== 'object' || item === null) {
        return null;
      }

      const raw = item as Record<string, unknown>;
      const approvalValue =
        raw.aprobado ?? raw.aprobacion ?? raw.aprobación ?? raw.estado;

      return {
        id: String(raw.id ?? raw.timestamp ?? raw.fecha ?? index),
        nombre: String(raw.nombre ?? raw.name ?? 'Invitado/a'),
        mensaje: String(raw.mensaje ?? raw.message ?? ''),
        aprobado: normalizeApproval(approvalValue),
      };
    })
    .filter((message): message is QuinceGuestMessage => {
      return message !== null && message.mensaje.trim().length > 0;
    });
}

const EVENT_INFO: QuinceEventInfo = {
  celebrationLabel: 'MIS 15',
  honoreeName: 'FRAN',
  eventDateIso: '2026-06-26T21:00:00-03:00',
  eventDateLabel: '26 de Junio 2026',
  eventTimeLabel: '21:00 hs',
  heroMessage: 'Te invito a compartir una noche inolvidable',
  heroSwipeLabel: 'Deslizá para descubrir los detalles',
  venueName: 'Cabañas Iñaquelen',
  venueAddress: '12 de Octubre 8450',
  dressCode: 'Elegante',
  dressCodeMessage: 'Se sugiere respetar una estética acorde a la ocasión.',
  dressCodeAccent: 'Podés sumar detalles visuales en plateado',
  hashtag: '#Mis15Fran',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=12+de+Octubre+8450,+Mar+del+Plata,+Argentina&z=15&output=embed',
  mapExternalUrl:
    'https://maps.google.com/?q=12+de+Octubre+8450,+Mar+del+Plata,+Argentina',
  playlistUrl:
    'https://open.spotify.com/playlist/37i9dQZF1DX6VdMW310YC7?si=8f66ed7f7fc04bc6',
  musicUrl: '/audio/andi-muhammad-rifai_cold-play-viva-la-vida-mp3.mp3',
  galleryImages: [
    {
      url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
      alt: 'Detalle floral con anillos en tonos suaves',
    },
    {
      url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80',
      alt: 'Retrato editorial de adolescente como referencia visual',
    },
  ],
};

/**
 * Servicio de datos para obtener la informacion de la invitacion.
 */
export const quinceInvitacionService: QuinceInvitationService = {
  /**
   * Devuelve la informacion central del evento.
   * @returns Datos completos del evento de quince.
   */
  getEventInfo() {
    return EVENT_INFO;
  },

  /**
   * Envía la confirmación RSVP al endpoint remoto para persistir datos y activar el email.
   * @param payload Datos normalizados del formulario.
   * @returns Promesa resuelta cuando el registro finaliza correctamente.
   */
  async submitRsvp(payload: QuinceRsvpPayload) {
    await post({
      tipo: 'rsvp',
      ...payload,
    });
  },

  /**
   * Envía un mensaje de dedicatoria al endpoint remoto.
   * @param payload Datos normalizados del mensaje.
   * @returns Promesa resuelta cuando el registro finaliza correctamente.
   */
  async submitMessage(payload: QuinceMessagePayload) {
    await post({
      tipo: 'mensaje',
      ...payload,
    });
  },

  /**
   * Obtiene el listado de mensajes para moderación.
   * @returns Colección de mensajes devuelta por el backend.
   */
  async getMessages() {
    const messagesUrl = new URL(RSVP_ENDPOINT);
    messagesUrl.searchParams.set('t', String(Date.now()));

    const response = await fetch(messagesUrl.toString(), {
      method: 'GET',
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error('No se pudo obtener el listado de mensajes.');
    }

    const result = (await response.json()) as unknown;

    if (Array.isArray(result)) {
      return normalizeMessages(result);
    }

    if (typeof result !== 'object' || result === null) {
      return [];
    }

    const messagesValue = (result as { messages?: unknown; mensajes?: unknown; data?: unknown }).messages;
    if (messagesValue !== undefined) {
      return normalizeMessages(messagesValue);
    }

    const mensajesValue = (result as { mensajes?: unknown }).mensajes;
    if (mensajesValue !== undefined) {
      return normalizeMessages(mensajesValue);
    }

    const dataValue = (result as { data?: unknown }).data;
    if (dataValue !== undefined) {
      return normalizeMessages(dataValue);
    }

    return [];
  },

  /**
   * Marca un mensaje como aprobado y vuelve a persistir en backend.
   * @param id Identificador del mensaje a aprobar.
   * @returns Promesa resuelta cuando la operación finaliza.
   */
  async approveMessage(id: string) {
    await post({
      tipo: 'aprobar',
      id,
    });
  },
};
