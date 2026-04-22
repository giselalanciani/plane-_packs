import {
  QuinceEventInfo,
  QuinceInvitationService,
} from '../types/quince-invitacion.types';

const EVENT_INFO: QuinceEventInfo = {
  honoreeName: 'Sofia',
  eventDateIso: '2026-11-21T21:00:00.000Z',
  venueName: 'Salon Magnolia',
  venueAddress: 'Av. Las Rosas 1540, Cordoba',
  dressCode: 'Elegante en tonos pastel',
  hashtag: '#Sofi15',
  galleryUrl: 'https://maps.google.com/?q=Salon+Magnolia+Cordoba',
  schedule: [
    { hour: '21:00', activity: 'Recepcion de invitados' },
    { hour: '22:00', activity: 'Entrada y vals' },
    { hour: '23:00', activity: 'Cena y brindis' },
    { hour: '00:30', activity: 'Mesa dulce y show' },
    { hour: '02:00', activity: 'Fiesta y DJ en vivo' },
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
};
