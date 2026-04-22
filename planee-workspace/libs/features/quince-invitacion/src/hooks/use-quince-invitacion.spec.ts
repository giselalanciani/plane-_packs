import { act, renderHook } from '@testing-library/react';

import { useQuinceInvitacion } from './use-quince-invitacion';
import { QuinceInvitationService } from '../types/quince-invitacion.types';

function createMockService(
  overrides?: Partial<QuinceInvitationService>
): QuinceInvitationService {
  return {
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
    submitRsvp: async () => undefined,
    submitMessage: async () => undefined,
    getMessages: async () => [],
    approveMessage: async () => undefined,
    ...overrides,
  };
}

describe('useQuinceInvitacion', () => {
  it('should build the invitation view model', async () => {
    const service = createMockService();
    const { result } = renderHook(() => useQuinceInvitacion(service));

    expect(result.current.eventInfo.honoreeName).toBe('Emma');
    expect(result.current.countdown.days).toBeGreaterThanOrEqual(0);
    expect(result.current.countdownLabel.length).toBeGreaterThan(0);
    expect(result.current.isMusicMuted).toBe(false);

    act(() => {
      result.current.increaseAdults();
      result.current.increaseMinors();
      result.current.toggleMusic();
      result.current.toggleMusic();
    });

    expect(result.current.rsvpForm.adults).toBe(1);
    expect(result.current.rsvpForm.minors).toBe(1);
    expect(result.current.isMusicMuted).toBe(false);
  });

  it('should validate the name before submitting RSVP', async () => {
    const submitRsvp = jest.fn();
    const service = createMockService({ submitRsvp });
    const { result } = renderHook(() =>
      useQuinceInvitacion(service)
    );

    await act(async () => {
      await result.current.submitRsvp();
    });

    expect(submitRsvp).not.toHaveBeenCalled();
    expect(result.current.rsvpError).toBe('Por favor ingresá tu nombre.');
    expect(result.current.isRsvpConfirmed).toBe(false);
  });

  it('should submit RSVP, show loading state and reset the form on success', async () => {
    let resolveSubmission: (() => void) | undefined;
    const submitRsvp = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmission = resolve;
        })
    );
    const service = createMockService({ submitRsvp });

    const { result } = renderHook(() =>
      useQuinceInvitacion(service)
    );

    act(() => {
      result.current.updateFullName('Emma Perez');
      result.current.increaseAdults();
      result.current.increaseMinors();
      result.current.updateAttendeesNotes('Emma y Sofia');
      result.current.updateDietaryRestriction('Vegano');
    });

    let submissionPromise: Promise<void> | undefined;

    await act(async () => {
      submissionPromise = result.current.submitRsvp();
    });

    expect(result.current.isRsvpSubmitting).toBe(true);
    expect(submitRsvp).toHaveBeenCalledWith({
      nombre: 'Emma Perez',
      adultos: 1,
      menores: 1,
      nombres: 'Emma y Sofia',
      restricciones: 'Vegano',
    });

    await act(async () => {
      resolveSubmission?.();
      await submissionPromise;
    });

    expect(result.current.isRsvpSubmitting).toBe(false);
    expect(result.current.isRsvpConfirmed).toBe(true);
    expect(result.current.rsvpError).toBeNull();
    expect(result.current.rsvpForm.fullName).toBe('');
    expect(result.current.rsvpForm.adults).toBe(0);
    expect(result.current.rsvpForm.minors).toBe(0);
    expect(result.current.rsvpForm.attendeesNotes).toBe('');
  });
});
