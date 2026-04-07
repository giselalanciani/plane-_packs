import { fireEvent, render, screen } from '@testing-library/react';

import { HomeFeature } from './home-feature';

describe('HomeFeature', () => {
  /**
   * Verifica que el feature compone una carta simple con secciones e ítems en español.
   */
  it('debe renderizar la landing de El Probador con su menú por secciones', () => {
    render(<HomeFeature />);

    expect(
      screen.getByRole('heading', {
        name: 'Menu El Probador',
      })
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Entradas' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Principales' })).toBeTruthy();
    expect(screen.getByText('Bruschetta clásica')).toBeTruthy();
  });

  /**
   * Verifica que el feature permite cambiar toda la experiencia al idioma inglés.
   */
  it('debe permitir cambiar la carta a inglés', () => {
    render(<HomeFeature />);

    fireEvent.click(screen.getByRole('button', { name: 'English' }));

    expect(
      screen.getByRole('heading', {
        name: 'El Probador Menu',
      })
    ).toBeTruthy();
  });
});
