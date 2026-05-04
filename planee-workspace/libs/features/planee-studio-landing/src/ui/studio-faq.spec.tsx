import { fireEvent, render, screen } from '@testing-library/react';

import { StudioFaq } from './sections/studio-faq';
import type { StudioFaqContent } from '../types/planee-studio-landing.types';

const FAQ_FIXTURE: StudioFaqContent = {
  title: 'Preguntas frecuentes',
  description: 'Descripcion de la seccion.',
  items: [
    { id: 'qr', question: 'Como funciona el QR?', answer: 'El QR redirige a la landing.' },
    { id: 'includes', question: 'Que incluye?', answer: 'Diseno y desarrollo.' },
  ],
};

describe('StudioFaq', () => {
  it('debe renderizar las preguntas', () => {
    render(<StudioFaq faq={FAQ_FIXTURE} />);

    expect(screen.getByText('Como funciona el QR?').textContent).toContain('Como funciona el QR?');
    expect(screen.getByText('Que incluye?').textContent).toContain('Que incluye?');
  });

  it('las respuestas deben estar ocultas por defecto', () => {
    render(<StudioFaq faq={FAQ_FIXTURE} />);

    expect(screen.queryByText('El QR redirige a la landing.')).toBeNull();
  });

  it('debe mostrar la respuesta al hacer click en la pregunta', () => {
    render(<StudioFaq faq={FAQ_FIXTURE} />);

    fireEvent.click(screen.getByRole('button', { name: /Como funciona el QR/i }));

    expect(screen.getByText('El QR redirige a la landing.').textContent).toContain(
      'El QR redirige a la landing.'
    );
  });

  it('debe cerrar la respuesta al hacer click de nuevo en la misma pregunta', () => {
    render(<StudioFaq faq={FAQ_FIXTURE} />);

    const btn = screen.getByRole('button', { name: /Como funciona el QR/i });
    fireEvent.click(btn);
    fireEvent.click(btn);

    expect(screen.queryByText('El QR redirige a la landing.')).toBeNull();
  });

  it('debe cerrar la respuesta anterior al abrir una nueva', () => {
    render(<StudioFaq faq={FAQ_FIXTURE} />);

    fireEvent.click(screen.getByRole('button', { name: /Como funciona el QR/i }));
    fireEvent.click(screen.getByRole('button', { name: /Que incluye/i }));

    expect(screen.queryByText('El QR redirige a la landing.')).toBeNull();
    expect(screen.getByText('Diseno y desarrollo.').textContent).toContain('Diseno y desarrollo.');
  });
});
