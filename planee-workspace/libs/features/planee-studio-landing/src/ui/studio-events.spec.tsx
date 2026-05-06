import { render, screen } from '@testing-library/react';

import { StudioEvents } from './sections/studio-events';
import type { StudioEventsContent } from '../types/planee-studio-landing.types';

/** @type {StudioEventsContent} Fixture de contenido de eventos para tests. */
const EVENTS_FIXTURE: StudioEventsContent = {
  eyebrow: 'EVENTOS',
  title: 'Invitaciones digitales premium',
  description: 'Descripcion de la seccion de eventos.',
  card: {
    eyebrow: 'INVITACIONES DIGITALES',
    title: 'Experiencia digital para eventos',
    subtitle: 'Landing personalizada para tu evento con:',
    features: ['Confirmacion automatica', 'Mensajes interactivos'],
    footnote: 'Todo en un solo link.',
    primaryCta: { label: 'Ver ejemplo real', href: 'https://example.com' },
  },
  features: [
    { id: 'confirmacion', label: 'Confirmacion automatica' },
    { id: 'invitados', label: 'Lista de invitados organizada' },
    { id: 'diseno', label: 'Diseno personalizado' },
    { id: 'acceso', label: 'Acceso desde cualquier dispositivo' },
  ],
  secondaryCtaQuestion: '¿Organizando un evento?',
  secondaryCta: { label: 'Ver invitaciones', href: 'https://example.com/invitaciones' },
};

describe('StudioEvents', () => {
  it('debe renderizar el eyebrow de la sección', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('EVENTOS')).toBeTruthy();
  });

  it('debe renderizar el título principal', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('Invitaciones digitales premium')).toBeTruthy();
  });

  it('debe renderizar el eyebrow y el título de la card', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('INVITACIONES DIGITALES')).toBeTruthy();
    expect(screen.getByText('Experiencia digital para eventos')).toBeTruthy();
  });

  it('debe renderizar todas las características de la card con guiones', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('Confirmacion automatica')).toBeTruthy();
    expect(screen.getByText('Mensajes interactivos')).toBeTruthy();
  });

  it('debe renderizar la lista de features con checkmarks', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('Lista de invitados organizada')).toBeTruthy();
    expect(screen.getByText('Diseno personalizado')).toBeTruthy();
    expect(screen.getByText('Acceso desde cualquier dispositivo')).toBeTruthy();
  });

  it('debe renderizar el CTA primario con href correcto', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    const primaryLink = screen.getByText('Ver ejemplo real').closest('a');
    expect(primaryLink?.getAttribute('href')).toBe('https://example.com');
  });

  it('debe renderizar el CTA secundario con href correcto', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    const secondaryLink = screen.getByText('Ver invitaciones').closest('a');
    expect(secondaryLink?.getAttribute('href')).toBe('https://example.com/invitaciones');
  });

  it('debe renderizar la pregunta del CTA secundario', () => {
    render(<StudioEvents events={EVENTS_FIXTURE} />);
    expect(screen.getByText('¿Organizando un evento?')).toBeTruthy();
  });
});
