import { useMemo } from 'react';

import { homeContentService } from '../services/home.service';
import { HomeContentService, HomeViewModel } from '../types/home.types';

/**
 * Encapsula la lógica de negocio para preparar el contenido de Home.
 * @param service Servicio de datos para obtener el contenido de Home.
 * @returns View model de Home listo para consumir en la UI.
 */
export function useHome(
  service: HomeContentService = homeContentService
): HomeViewModel {
  return useMemo(() => {
    const content = service.getHomeContent();

    return {
      content,
      screenReaderDescription:
        'Sección de inicio con información principal para la navegación.',
    };
  }, [service]);
}
