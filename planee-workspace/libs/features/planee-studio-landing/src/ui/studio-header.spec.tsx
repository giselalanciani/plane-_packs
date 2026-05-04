import { fireEvent, render, screen } from '@testing-library/react';

import { StudioHeader } from './sections/studio-header';
import type { StudioNavContent } from '../types/planee-studio-landing.types';

const NAV_FIXTURE: StudioNavContent = {
  brand: 'Planee Studio',
  ctaLabel: 'Hablemos',
  ctaHref: '#contacto',
  items: [
    { id: 'servicios', label: 'Servicios', href: '#servicios' },
    { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
    { id: 'preguntas', label: 'FAQ', href: '#preguntas' },
    { id: 'contacto', label: 'Contacto', href: '#contacto' },
  ],
};

describe('StudioHeader', () => {
  it('debe renderizar la marca', () => {
    render(<StudioHeader nav={NAV_FIXTURE} />);

    expect(screen.getAllByText('Planee Studio')[0].textContent).toContain('Planee Studio');
  });

  it('debe renderizar los enlaces de navegacion desktop', () => {
    render(<StudioHeader nav={NAV_FIXTURE} />);

    expect(screen.getByText('Servicios').getAttribute('href')).toBe('#servicios');
    expect(screen.getByText('Proyectos').getAttribute('href')).toBe('#proyectos');
    expect(screen.getByText('FAQ').getAttribute('href')).toBe('#preguntas');
  });

  it('debe mostrar el menu movil al hacer click en el boton hamburguesa', () => {
    render(<StudioHeader nav={NAV_FIXTURE} />);

    const hamburger = screen.getByRole('button', { name: /abrir menú/i });
    expect(hamburger.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(hamburger);

    expect(screen.getByRole('navigation', { name: /menú móvil/i })).toBeTruthy();
    expect(screen.getByRole('button', { name: /cerrar menú/i }).getAttribute('aria-expanded')).toBe(
      'true'
    );
  });

  it('debe cerrar el menu movil al hacer click de nuevo en el boton', () => {
    render(<StudioHeader nav={NAV_FIXTURE} />);

    const hamburger = screen.getByRole('button', { name: /abrir menú/i });
    fireEvent.click(hamburger);
    fireEvent.click(screen.getByRole('button', { name: /cerrar menú/i }));

    expect(screen.queryByRole('navigation', { name: /menú móvil/i })).toBeNull();
  });
});
