import { fireEvent, render, screen } from '@testing-library/react';

import { RsvpForm } from './rsvp-form';
import { QuinceRsvpForm } from '../types/quince-invitacion.types';

function createRsvpFormState(): QuinceRsvpForm {
  return {
    fullName: 'Fran Pérez',
    adults: 2,
    minors: 1,
    attendeesNotes: 'Fran, Ana y Juli',
    dietaryRestriction: 'Ninguna',
    willAttend: true,
  };
}

describe('RsvpForm', () => {
  it('should disable the submit button and show the loading state', () => {
    render(
      <RsvpForm
        dietaryOptions={['Ninguna', 'Vegano']}
        rsvpForm={createRsvpFormState()}
        isRsvpConfirmed={false}
        isRsvpSubmitting
        rsvpError={null}
        onSubmit={jest.fn().mockResolvedValue(undefined)}
        onFullNameChange={jest.fn()}
        onIncreaseAdults={jest.fn()}
        onDecreaseAdults={jest.fn()}
        onIncreaseMinors={jest.fn()}
        onDecreaseMinors={jest.fn()}
        onAttendeesNotesChange={jest.fn()}
        onDietaryRestrictionChange={jest.fn()}
        onToggleWillAttend={jest.fn()}
      />
    );

    expect(
      (screen.getByRole('button', { name: 'Enviando...' }) as HTMLButtonElement)
        .disabled
    ).toBe(true);
  });

  it('should render the success and error feedback messages', () => {
    render(
      <RsvpForm
        dietaryOptions={['Ninguna', 'Vegano']}
        rsvpForm={createRsvpFormState()}
        isRsvpConfirmed
        isRsvpSubmitting={false}
        rsvpError='Hubo un error al enviar la confirmación'
        onSubmit={jest.fn().mockResolvedValue(undefined)}
        onFullNameChange={jest.fn()}
        onIncreaseAdults={jest.fn()}
        onDecreaseAdults={jest.fn()}
        onIncreaseMinors={jest.fn()}
        onDecreaseMinors={jest.fn()}
        onAttendeesNotesChange={jest.fn()}
        onDietaryRestrictionChange={jest.fn()}
        onToggleWillAttend={jest.fn()}
      />
    );

    expect(
      screen.queryByText('¡Gracias! Tu asistencia fue confirmada ✨')
    ).toBeTruthy();
    expect(
      screen.queryByText('Hubo un error al enviar la confirmación')
    ).toBeTruthy();
  });

  it('should submit from the same page without redirecting', async () => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);

    render(
      <RsvpForm
        dietaryOptions={['Ninguna', 'Vegano']}
        rsvpForm={createRsvpFormState()}
        isRsvpConfirmed={false}
        isRsvpSubmitting={false}
        rsvpError={null}
        onSubmit={onSubmit}
        onFullNameChange={jest.fn()}
        onIncreaseAdults={jest.fn()}
        onDecreaseAdults={jest.fn()}
        onIncreaseMinors={jest.fn()}
        onDecreaseMinors={jest.fn()}
        onAttendeesNotesChange={jest.fn()}
        onDietaryRestrictionChange={jest.fn()}
        onToggleWillAttend={jest.fn()}
      />
    );

    fireEvent.submit(screen.getByRole('button', { name: 'Confirmar asistencia' }).closest('form')!);

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
