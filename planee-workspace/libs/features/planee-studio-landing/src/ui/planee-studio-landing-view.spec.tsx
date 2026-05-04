import { render, screen } from '@testing-library/react';

import { PlaneeStudioLandingView } from './planee-studio-landing-view';

describe('PlaneeStudioLandingView', () => {
  it('should render feature title and link', () => {
    render(
      <PlaneeStudioLandingView
        viewModel={{
          nav: {
            brand: 'Planee Studio',
            ctaLabel: 'Hablemos',
            ctaHref: '#contacto',
            items: [
              { id: 'servicios', label: 'Servicios', href: '#servicios' },
              { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
              { id: 'preguntas', label: 'FAQ', href: '#preguntas' },
              { id: 'contacto', label: 'Contacto', href: '#contacto' },
            ],
          },
          hero: {
            eyebrow: 'Planee Studio',
            title: 'Planee Studio',
            description: 'Migracion',
            primaryCtaLabel: 'Contame tu idea',
            primaryCtaHref: '#contacto',
            secondaryCtaLabel: 'Ver ejemplos',
            secondaryCtaHref: '#proyectos',
            previewImageSrc: '/legacy/assets/hero_image2.png',
            previewImageAlt: 'Hero',
          },
          services: {
            title: 'Servicios',
            description: 'Desc',
            items: [
              {
                id: 'landing-pages',
                kicker: 'Diseno',
                title: 'Landing pages',
                description: 'Desc',
              },
            ],
          },
          projects: {
            title: 'Proyectos',
            description: 'Desc',
            items: [
              {
                id: 'cnmp',
                category: 'Categoria',
                title: 'Proyecto',
                description: 'Desc',
                href: 'https://example.com',
                imageSrc: '/legacy/assets/screen_nautico.jpg',
                imageAlt: 'Proyecto',
              },
            ],
          },
          faq: {
            title: 'FAQ',
            description: 'Desc',
            items: [
              {
                id: 'qr',
                question: 'Pregunta',
                answer: 'Respuesta',
              },
            ],
          },
          contact: {
            title: 'Contacto',
            description: 'Desc',
            whatsappLabel: 'WhatsApp',
            whatsappHref: 'https://wa.me/5492235691133',
          },
          footer: {
            brand: 'Planee Studio',
            location: 'Mar del Plata',
            rights: '© 2026',
          },
          legacyLabel: 'Ver landing legada',
          legacyPreviewPath: '/legacy/index.html',
        }}
      />
    );

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(
      'Planee Studio'
    );
    expect(screen.getByRole('link', { name: /Ver landing legada/i }).getAttribute('href')).toBe(
      '/legacy/index.html'
    );
  });
});
