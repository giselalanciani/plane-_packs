import { renderHook } from '@testing-library/react';

import { usePlaneeStudioLanding } from './use-planee-studio-landing';

describe('usePlaneeStudioLanding', () => {
  it('should map service content into a view model', () => {
    const service = {
      getContent: () => ({
        hero: {
          eyebrow: 'Planee Studio',
          title: 'Test',
          description: 'Test subtitle',
          primaryCtaLabel: 'Go contact',
          primaryCtaHref: '#contacto',
          secondaryCtaLabel: 'Go projects',
          secondaryCtaHref: '#proyectos',
          previewImageSrc: '/legacy/assets/hero_image2.png',
          previewImageAlt: 'Hero',
        },
        services: {
          title: 'Servicios',
          description: 'Desc',
          items: [],
        },
        projects: {
          title: 'Proyectos',
          description: 'Desc',
          items: [],
        },
        faq: {
          title: 'FAQ',
          description: 'Desc',
          items: [],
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
        legacyLabel: 'Ver legado',
        legacyPreviewPath: '/legacy/index.html',
      }),
    };

    const { result } = renderHook(() => usePlaneeStudioLanding(service));

    expect(result.current.hero.title).toBe('Test');
    expect(result.current.legacyPreviewPath).toBe('/legacy/index.html');
  });
});
