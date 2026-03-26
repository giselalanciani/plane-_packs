import { render, screen } from '@testing-library/react';

import { HomeView } from './home-view';

describe('HomeView', () => {
  /**
   * Verifica que la UI muestra correctamente la información recibida.
   */
  it('debe renderizar título, subtítulo y descripción', () => {
    render(
      <HomeView
        viewModel={{
          content: {
            title: 'Título Home',
            subtitle: 'Subtítulo Home',
            description: 'Descripción Home',
          },
          screenReaderDescription: 'Descripción accesible',
        }}
      />
    );

    expect(
      screen.getByRole('heading', {
        name: 'Título Home',
      })
    ).toBeTruthy();
    expect(screen.getByText('Subtítulo Home')).toBeTruthy();
    expect(screen.getByText('Descripción Home')).toBeTruthy();
  });
});
