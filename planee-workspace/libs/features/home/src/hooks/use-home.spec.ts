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
        title: 'Menu El Probador',
        subtitle: 'Carta del restaurante',
        categories: [
          {
            id: 'starters',
            label: 'Entradas',
            items: [
              {
                id: 'bruschetta',
                name: 'Bruschetta clásica',
                description: 'Pan tostado, tomate fresco, ajo y albahaca.',
                price: '$8.500',
              },
            ],
          },
          {
            id: 'drinks',
            label: 'Bebidas',
            items: [
              {
                id: 'limonada',
                name: 'Limonada con menta y jengibre',
                description: 'Preparada en el momento.',
                price: '$5.900',
              },
            ],
          },
        ],
      },
      en: {
        title: 'El Probador Menu',
        subtitle: 'Restaurant menu',
        categories: [
          {
            id: 'starters',
            label: 'Starters',
            items: [
              {
                id: 'bruschetta',
                name: 'Classic bruschetta',
                description: 'Toasted bread, fresh tomato, garlic, and basil.',
                price: '$8.500',
              },
            ],
          },
          {
            id: 'drinks',
            label: 'Drinks',
            items: [
              {
                id: 'lemonade',
                name: 'Mint and ginger lemonade',
                description: 'Freshly made to order.',
                price: '$5.900',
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

    expect(result.current.content.title).toBe('Menu El Probador');
    expect(result.current.content.categories).toHaveLength(2);
    expect(result.current.currentLanguage).toBe('es');
    expect(result.current.currentCategoryId).toBe('starters');
    expect(result.current.screenReaderDescription).toContain('secciones');

    act(() => {
      result.current.onCategoryChange('drinks');
    });

    expect(result.current.currentCategoryId).toBe('drinks');

    act(() => {
      result.current.onLanguageChange('en');
    });

    expect(result.current.content.title).toBe('El Probador Menu');
    expect(result.current.content.subtitle).toBe('Restaurant menu');
    expect(result.current.currentLanguage).toBe('en');
    expect(result.current.screenReaderDescription).toContain('section');
  });
});
