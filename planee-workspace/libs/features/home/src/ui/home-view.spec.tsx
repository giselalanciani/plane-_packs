import { fireEvent, render, screen } from '@testing-library/react';

import { HomeView } from './home-view';

describe('HomeView', () => {
  /**
   * Verifica que la UI presenta hero, categorías y platos del menú editorial.
   */
  it('debe renderizar título, CTA y categoría activa del menú', () => {
    const onLanguageChange = jest.fn();
    const onCategoryChange = jest.fn();

    render(
      <HomeView
        viewModel={{
          content: {
            restaurantName: 'El Probador',
            hero: {
              titleLead: 'Carta de',
              titleAccent: 'Estación',
              description: 'Ingredientes frescos de temporada, sabores que inspiran cada servicio.',
              menuCtaLabel: 'Ver carta',
              bookingCtaLabel: 'Reservar mesa',
            },
            intro: {
              eyebrow: 'Nuestra',
              titleLead: 'Propuesta',
              titleAccent: 'Gastronómica',
              description: 'Cada plato celebra el producto en su mejor momento.',
            },
            values: [
              {
                id: 'signature-cuisine',
                icon: '👨‍🍳',
                title: 'Cocina de Autor',
                description: 'Técnicas modernas aplicadas con respeto al producto.',
              },
              {
                id: 'seasonal-rhythm',
                icon: '🍃',
                title: 'Temporada',
                description: 'La carta cambia junto con las estaciones.',
              },
            ],
            footer: {
              titleLead: 'Carta de',
              titleAccent: 'Estación',
              note: 'Experiencia gastronómica · 2026',
              reservationsLabel: 'Reservas',
              reservationsPhone: '+34 900 000 000',
              openingHours: 'Lun – Dom · 13:00 – 16:00 · 20:00 – 23:30',
              address: 'Alvarado 2002, Mar del Plata',
              rights: '© 2026 · Todos los derechos reservados',
            },
            categories: [
              {
                id: 'starters',
                label: 'Entradas',
                description: 'Frescura y contraste para iniciar la experiencia.',
                icon: '🌿',
                items: [
                  {
                    id: 'gazpacho',
                    name: 'Gazpacho de Tomate y Albahaca',
                    description: 'Tomates maduros, albahaca fresca y aceite de oliva.',
                    price: '€ 9',
                    badge: 'Vegano',
                    visualHint: 'Tomate · Albahaca',
                    tone: 'garden',
                  },
                ],
              },
              {
                id: 'drinks',
                label: 'Bebidas',
                description: 'Mocktails y aguas para acompañar el servicio.',
                icon: '🍷',
                items: [
                  {
                    id: 'mocktail',
                    name: 'Citrus Tonic sin Alcohol',
                    description: 'Pomelo, limón y romero con final perfumado.',
                    price: '€ 7',
                    badge: 'Mocktail',
                    visualHint: 'Pomelo · Romero',
                    tone: 'ocean',
                  },
                ],
              },
            ],
          },
          currentLanguage: 'es',
          availableLanguages: [
            { code: 'es', label: 'ES', ariaLabel: 'Español' },
            { code: 'en', label: 'EN', ariaLabel: 'English' },
          ],
          currentCategoryId: 'starters',
          activeCategory: {
            id: 'starters',
            label: 'Entradas',
            description: 'Frescura y contraste para iniciar la experiencia.',
            icon: '🌿',
            items: [
              {
                id: 'gazpacho',
                name: 'Gazpacho de Tomate y Albahaca',
                description: 'Tomates maduros, albahaca fresca y aceite de oliva.',
                price: '€ 9',
                badge: 'Vegano',
                visualHint: 'Tomate · Albahaca',
                tone: 'garden',
              },
            ],
          },
          screenReaderDescription: 'Carta digital accesible con navegación por categorías.',
          onLanguageChange,
          onCategoryChange,
        }}
      />
    );

    expect(
      screen.getByRole('heading', {
        name: 'Carta de Estación',
        level: 1,
      })
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Reservar mesa' })).toBeTruthy();
    expect(screen.getByText('Gazpacho de Tomate y Albahaca')).toBeTruthy();

    const floatingHeader = screen.getByText('Selección actual').closest('section');
    expect(floatingHeader?.className).toContain('sticky');

    fireEvent.click(screen.getByRole('button', { name: 'Bebidas' }));
    expect(onCategoryChange).toHaveBeenCalledWith('drinks');

    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(onLanguageChange).toHaveBeenCalledWith('en');
  });
});
