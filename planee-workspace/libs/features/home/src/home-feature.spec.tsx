import { render, screen } from '@testing-library/react';

import { HomeFeature } from './home-feature';

describe('HomeFeature', () => {
  /**
   * Verifica que el feature integra hook y vista correctamente.
   */
  it('debe renderizar el contenido de Home', () => {
    render(<HomeFeature />);

    expect(
      screen.getByRole('heading', {
        name: 'Bienvenido',
      })
    ).toBeTruthy();
  });
});
