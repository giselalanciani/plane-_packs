import { renderHook } from '@testing-library/react';

import { useQuinceInvitacion } from './use-quince-invitacion';
import { QuinceInvitationService } from '../types/quince-invitacion.types';

describe('useQuinceInvitacion', () => {
  it('should build the invitation view model', () => {
    const mockService: QuinceInvitationService = {
      getEventInfo: () => ({
        honoreeName: 'Emma',
        eventDateIso: '2099-01-01T03:00:00.000Z',
        venueName: 'Salon Norte',
        venueAddress: 'Calle 123',
        dressCode: 'Elegante',
        hashtag: '#Emma15',
        galleryUrl: 'https://example.com',
        schedule: [{ hour: '21:00', activity: 'Recepcion' }],
      }),
    };

    const { result } = renderHook(() => useQuinceInvitacion(mockService));

    expect(result.current.eventInfo.honoreeName).toBe('Emma');
    expect(result.current.daysToEvent).toBeGreaterThan(0);
    expect(result.current.countdownLabel.length).toBeGreaterThan(0);
  });
});
