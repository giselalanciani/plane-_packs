import { fireEvent, render, screen } from '@testing-library/react';

import App from './app';

describe('App', () => {
  /**
   * Verifica que la app monta correctamente la carta de estación en la ruta principal.
   */
  it('should render successfully', async () => {
    const { baseElement } = render(<App />);

    expect(baseElement).toBeTruthy();
    expect(
      await screen.findByRole('heading', { name: 'Carta de Estación', level: 1 })
    ).toBeTruthy();
    expect(await screen.findByRole('link', { name: 'Reservar mesa' })).toBeTruthy();
  });

  /**
   * Verifica que la ruta raíz carga la experiencia real del menú en español por defecto.
   */
  it('should render the seasonal menu on the root route in Spanish by default', async () => {
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Carta de Estación', level: 1 })
    ).toBeTruthy();
    expect(await screen.findByText('Pixos de tortilla con crema ácida')).toBeTruthy();
  });

  /**
   * Verifica que el cliente puede cambiar toda la experiencia al inglés.
   */
  it('should allow switching the seasonal menu experience to English', async () => {
    render(<App />);

    fireEvent.click(await screen.findByRole('button', { name: 'English' }));

    expect(
      await screen.findByRole('heading', { name: 'Seasonal Menu', level: 1 })
    ).toBeTruthy();
    expect(await screen.findByRole('link', { name: 'Book a table' })).toBeTruthy();
  });
});
