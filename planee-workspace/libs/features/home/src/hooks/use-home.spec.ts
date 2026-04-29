import { act, renderHook } from '@testing-library/react';

import { useHome } from './use-home';
import { HomeContent, HomeContentService, HomeLanguage } from '../types/home.types';

describe('useHome', () => {
  /**
   * Verifica que el hook administra idioma y categoría activa del menú digital.
   */
  it('debe entregar el contenido del menú y permitir cambiar idioma y categoría', () => {
    const translations: Record<HomeLanguage, HomeContent> = {
      es: {
        restaurantName: 'El Probador',
        hero: {
          eyebrow: 'Carta de Estación',
          year: '2026',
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
            description: 'Frescura para iniciar la experiencia.',
            icon: '🌿',
            items: [
              {
                id: 'gazpacho',
                name: 'Gazpacho de Tomate y Albahaca',
                description: 'Tomates maduros y albahaca fresca.',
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
            description: 'Mocktails y aguas para acompañar el menú.',
            icon: '🍷',
            items: [
              {
                id: 'mocktail',
                name: 'Citrus Tonic sin Alcohol',
                description: 'Pomelo, limón y romero.',
                price: '€ 7',
                badge: 'Mocktail',
                visualHint: 'Pomelo · Romero',
                tone: 'ocean',
              },
            ],
          },
        ],
      },
      en: {
        restaurantName: 'El Probador',
        hero: {
          eyebrow: 'Seasonal Menu',
          year: '2026',
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          description: 'Fresh ingredients and warm flavours for each service.',
          menuCtaLabel: 'View menu',
          bookingCtaLabel: 'Book a table',
        },
        intro: {
          eyebrow: 'Our',
          titleLead: 'Gastronomic',
          titleAccent: 'Proposal',
          description: 'Each dish celebrates the product at its best moment.',
        },
        values: [
          {
            id: 'signature-cuisine',
            icon: '👨‍🍳',
            title: 'Signature Cuisine',
            description: 'Technique and respect for every ingredient.',
          },
        ],
        footer: {
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          note: 'Gastronomic experience · 2026',
          reservationsLabel: 'Reservations',
          reservationsPhone: '+34 900 000 000',
          openingHours: 'Mon – Sun · 13:00 – 16:00 · 20:00 – 23:30',
          address: 'Alvarado 2002, Mar del Plata',
          rights: '© 2026 · All rights reserved',
        },
        categories: [
          {
            id: 'starters',
            label: 'Starters',
            description: 'Fresh openings for the experience.',
            icon: '🌿',
            items: [
              {
                id: 'gazpacho',
                name: 'Tomato and Basil Gazpacho',
                description: 'Ripe tomatoes and fresh basil.',
                price: '€ 9',
                badge: 'Vegan',
                visualHint: 'Tomato · Basil',
                tone: 'garden',
              },
            ],
          },
          {
            id: 'drinks',
            label: 'Drinks',
            description: 'Mocktails and waters for the menu.',
            icon: '🍷',
            items: [
              {
                id: 'mocktail',
                name: 'Alcohol-Free Citrus Tonic',
                description: 'Grapefruit, lemon and rosemary.',
                price: '€ 7',
                badge: 'Mocktail',
                visualHint: 'Grapefruit · Rosemary',
                tone: 'ocean',
              },
            ],
          },
        ],
      },
    };

    const mockService: HomeContentService = {
      getHomeContent: (language) => translations[language],
    };

    const { result } = renderHook(() => useHome(mockService));

    expect(result.current.content.hero.titleAccent).toBe('Estación');
    expect(result.current.content.categories).toHaveLength(2);
    expect(result.current.currentLanguage).toBe('es');
    expect(result.current.currentCategoryId).toBe('starters');
    expect(result.current.activeCategory.id).toBe('starters');
    expect(result.current.availableLanguages[0]?.label).toBe('ES');
    expect(result.current.screenReaderDescription).toContain('categorías');

    act(() => {
      result.current.onCategoryChange('drinks');
    });

    expect(result.current.currentCategoryId).toBe('drinks');
    expect(result.current.activeCategory.id).toBe('drinks');

    act(() => {
      result.current.onLanguageChange('en');
    });

    expect(result.current.content.hero.titleLead).toBe('Seasonal');
    expect(result.current.content.hero.bookingCtaLabel).toBe('Book a table');
    expect(result.current.currentLanguage).toBe('en');
    expect(result.current.screenReaderDescription).toContain('digital menu');
  });
});
