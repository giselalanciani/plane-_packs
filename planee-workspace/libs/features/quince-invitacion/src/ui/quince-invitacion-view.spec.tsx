import { render, screen } from '@testing-library/react';

import { QuinceInvitacionView } from './quince-invitacion-view';
import { QuinceInvitationViewModel } from '../types/quince-invitacion.types';

class IntersectionObserverMock {
  disconnect() {
    return undefined;
  }

  observe() {
    return undefined;
  }

  unobserve() {
    return undefined;
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: IntersectionObserverMock,
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn().mockResolvedValue(undefined),
});

describe('QuinceInvitacionView', () => {
  it('should render principal invitation data', () => {
    const toggleMusic = jest.fn();
    const viewModel: QuinceInvitationViewModel = {
      eventInfo: {
        celebrationLabel: 'MIS 15',
        honoreeName: 'Luna',
        eventDateIso: '2099-01-01T03:00:00.000Z',
        eventDateLabel: '1 de Enero 2099',
        eventTimeLabel: '21:00 hs',
        heroMessage: 'Te invito a compartir una noche inolvidable',
        heroSwipeLabel: 'Desliza para descubrir los detalles',
        venueName: 'Salon Central',
        venueAddress: 'Av. Principal 100',
        dressCode: 'Elegante',
        dressCodeMessage: 'Mensaje dress code',
        dressCodeAccent: 'Detalle plateado',
        hashtag: '#Luna15',
        mapEmbedUrl: 'https://maps.google.com/maps?q=cordoba&output=embed',
        mapExternalUrl: 'https://maps.google.com/?q=cordoba',
        playlistUrl: 'https://spotify.com',
        musicUrl: 'https://example.com/audio.mp3',
        galleryImages: [
          {
            url: 'https://example.com/image-1.jpg',
            alt: 'Imagen uno',
          },
        ],
      },
      countdown: {
        days: 10,
        hours: 5,
        minutes: 15,
        seconds: 20,
      },
      countdownLabel: 'Faltan 100 dias',
      dietaryOptions: ['Ninguna'],
      guestMessages: [],
      messageDraft: '',
      messageSignature: '',
      isMessageSubmitting: false,
      isMessageSent: false,
      isMusicMuted: true,
      rsvpForm: {
        fullName: '',
        adults: 0,
        minors: 0,
        attendeesNotes: '',
        dietaryRestriction: 'Ninguna',
        willAttend: true,
      },
      isRsvpConfirmed: false,
      isRsvpSubmitting: false,
      rsvpError: null,
      toggleMusic,
      updateFullName: jest.fn(),
      increaseAdults: jest.fn(),
      decreaseAdults: jest.fn(),
      increaseMinors: jest.fn(),
      decreaseMinors: jest.fn(),
      updateAttendeesNotes: jest.fn(),
      updateDietaryRestriction: jest.fn(),
      toggleWillAttend: jest.fn(),
      submitRsvp: jest.fn(),
      updateMessageDraft: jest.fn(),
      updateMessageSignature: jest.fn(),
      submitMessage: jest.fn(),
    };

    render(<QuinceInvitacionView viewModel={viewModel} />);

    expect(screen.getByRole('heading', { level: 1, name: /Luna/i })).toBeTruthy();
    expect(screen.getAllByText(/Salon Central/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /Confirmar asistencia/i })).toBeTruthy();
  });
});
