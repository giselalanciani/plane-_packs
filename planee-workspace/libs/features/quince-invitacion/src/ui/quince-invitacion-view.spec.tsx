import { render, screen } from '@testing-library/react';

import { QuinceInvitacionView } from './quince-invitacion-view';
import { QuinceInvitationViewModel } from '../types/quince-invitacion.types';

describe('QuinceInvitacionView', () => {
  it('should render principal invitation data', () => {
    const viewModel: QuinceInvitationViewModel = {
      eventInfo: {
        honoreeName: 'Luna',
        eventDateIso: '2099-01-01T03:00:00.000Z',
        venueName: 'Salon Central',
        venueAddress: 'Av. Principal 100',
        dressCode: 'Elegante',
        hashtag: '#Luna15',
        galleryUrl: 'https://example.com',
        schedule: [
          { hour: '21:00', activity: 'Recepcion' },
          { hour: '22:00', activity: 'Vals' },
        ],
      },
      daysToEvent: 100,
      countdownLabel: 'Faltan 100 dias',
    };

    render(<QuinceInvitacionView viewModel={viewModel} />);

    expect(screen.getByRole('heading', { name: /Luna/i })).toBeTruthy();
    expect(screen.getByText(/Salon Central/i)).toBeTruthy();
    expect(screen.getByText(/Recepcion/i)).toBeTruthy();
  });
});
