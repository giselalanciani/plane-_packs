import { fireEvent, render, screen } from '@testing-library/react';

import { HomeView } from './home-view';

describe('HomeView', () => {
  /**
    * Verifica que la UI presenta una carta simple con secciones e ítems.
   */
  it('debe renderizar título, categorías y platos del menú', () => {
    const onLanguageChange = jest.fn();
    const onCategoryChange = jest.fn();

    render(
      <HomeView
        viewModel={{
          content: {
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
          currentLanguage: 'es',
          availableLanguages: [
            { code: 'es', label: 'Español' },
            { code: 'en', label: 'English' },
          ],
          currentCategoryId: 'starters',
          screenReaderDescription: 'Carta digital accesible con navegación por categorías.',
          onLanguageChange,
          onCategoryChange,
        }}
      />
    );

    expect(
      screen.getByRole('heading', {
        name: 'Menu El Probador',
      })
    ).toBeTruthy();
    expect(screen.getByText('Carta del restaurante')).toBeTruthy();
    expect(screen.getAllByText('Bruschetta clásica').length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'Bebidas' }));
    expect(onCategoryChange).toHaveBeenCalledWith('drinks');

    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(onLanguageChange).toHaveBeenCalledWith('en');
  });
});
