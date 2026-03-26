import { render, screen } from '@testing-library/react';

import App from './app';

describe('App', () => {
  /**
   * Verifica que la app monta correctamente su árbol de rutas.
   */
  it('should render successfully', () => {
    const { baseElement } = render(<App />);
    expect(baseElement).toBeTruthy();
  });

  /**
   * Verifica que la ruta raíz carga la feature Home.
   */
  it('should render home feature title on root route', async () => {
    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Bienvenido' })).toBeTruthy();
  });
});
