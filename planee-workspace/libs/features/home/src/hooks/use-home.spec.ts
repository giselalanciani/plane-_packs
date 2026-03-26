import { renderHook } from '@testing-library/react';

import { useHome } from './use-home';
import { HomeContentService } from '../types/home.types';

describe('useHome', () => {
  /**
   * Verifica que el hook expone el contenido de Home.
   */
  it('debe entregar el contenido de Home', () => {
    const mockService: HomeContentService = {
      getHomeContent: () => ({
        title: 'Bienvenido',
        subtitle: 'Inicio de la experiencia',
        description:
          'Esta sección centraliza la información inicial para continuar con el flujo principal.',
      }),
    };

    const { result } = renderHook(() => useHome(mockService));

    expect(result.current.content.title).toBe('Bienvenido');
    expect(result.current.content.subtitle).toBe('Inicio de la experiencia');
    expect(result.current.content.description).toContain('información inicial');
    expect(result.current.screenReaderDescription).toContain('navegación');
  });
});
