import { fireEvent, render, screen } from '@testing-library/react';

import { InfoClave } from './info-clave';

describe('InfoClave', () => {
  it('should render event key information and trigger location scroll', () => {
    const onScrollUbicacion = jest.fn();

    render(
      <InfoClave
        eventDateLabel="26 de Junio 2026"
        eventTimeLabel="21:00 hs"
        venueName="Cabañas Iñaquelen"
        venueAddress="12 de Octubre 8450"
        onScrollUbicacion={onScrollUbicacion}
      />
    );

    expect(screen.getByRole('heading', { name: /Detalles del evento/i })).toBeTruthy();
    expect(screen.getByText('26 de Junio 2026')).toBeTruthy();
    expect(screen.getByText('21:00 hs')).toBeTruthy();
    expect(screen.getByText('Cabañas Iñaquelen')).toBeTruthy();
    expect(screen.getByText('12 de Octubre 8450')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Ver ubicación/i }));

    expect(onScrollUbicacion).toHaveBeenCalledTimes(1);
  });
});
