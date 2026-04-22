import {
    QuinceInvitationService,
    QuinceEventInfo,
} from '../types/quince-invitacion.types';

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
};
