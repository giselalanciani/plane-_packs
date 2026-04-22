import { act, renderHook } from '@testing-library/react';

import { useQuinceInvitacion } from './use-quince-invitacion';
import { QuinceInvitationService } from '../types/quince-invitacion.types';

describe('useQuinceInvitacion', () => {
  it('should build the invitation view model', () => {
    const mockService: QuinceInvitationService = {
      getEventInfo: () => ({
        celebrationLabel: 'MIS 15',
        honoreeName: 'Emma',
        eventDateIso: '2099-01-01T03:00:00.000Z',
        eventDateLabel: '1 de Enero 2099',
        eventTimeLabel: '21:00 hs',
        heroMessage: 'Mensaje',
        heroSwipeLabel: 'Desliza',
        venueName: 'Salon Norte',
        venueAddress: 'Calle 123',
        dressCode: 'Elegante',
        dressCodeMessage: 'Mensaje de dress code',
        dressCodeAccent: 'Detalle visual',
        hashtag: '#Emma15',
        mapEmbedUrl: 'https://maps.google.com/maps?q=cordoba&output=embed',
        mapExternalUrl: 'https://maps.google.com/?q=cordoba',
        playlistUrl: 'https://spotify.com',
        musicUrl: 'https://example.com/audio.mp3',
        galleryImages: [{ url: 'https://example.com/image.jpg', alt: 'Imagen' }],
      }),
    };

    const { result } = renderHook(() => useQuinceInvitacion(mockService));

    expect(result.current.eventInfo.honoreeName).toBe('Emma');
    expect(result.current.countdown.days).toBeGreaterThanOrEqual(0);
    expect(result.current.countdownLabel.length).toBeGreaterThan(0);
    expect(result.current.isMusicMuted).toBe(false);

    act(() => {
      result.current.increaseAdults();
      result.current.increaseMinors();
      result.current.toggleMusic();
      result.current.toggleMusic();
      result.current.updateMessageDraft('Hola Fran');
      result.current.submitRsvp();
    });

    act(() => {
      result.current.submitMessage();
    });

    expect(result.current.rsvpForm.adults).toBe(1);
    expect(result.current.rsvpForm.minors).toBe(1);
    expect(result.current.isMusicMuted).toBe(false);
    expect(result.current.isMessageSent).toBe(true);
    expect(result.current.isRsvpConfirmed).toBe(true);
  });
});
