import { fireEvent, render, screen } from '@testing-library/react';

import { HomeFeature } from './home-feature';

describe('HomeFeature', () => {
  /**
   * Verifica que el feature compone la experiencia gastronómica bilingüe en español por defecto.
   */
  it('debe renderizar la carta estacional con CTA y categoría inicial', () => {
    render(<HomeFeature />);

    expect(
      screen.getByRole('heading', {
        name: 'Carta de Estación',
        level: 1,
      })
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Reservar mesa' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Entradas' })).toBeTruthy();
    expect(screen.getByText('Pixos de tortilla con crema ácida')).toBeTruthy();
  });

  /**
   * Verifica que el feature permite cambiar toda la experiencia al idioma inglés.
   */
  it('debe permitir cambiar la carta a inglés', () => {
    render(<HomeFeature />);

    fireEvent.click(screen.getByRole('button', { name: 'English' }));

    expect(
      screen.getByRole('heading', {
        name: 'Seasonal Menu',
        level: 1,
      })
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Book a table' })).toBeTruthy();
  });
});
