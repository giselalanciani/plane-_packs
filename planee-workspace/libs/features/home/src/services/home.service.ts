import { HomeContent, HomeContentService } from '../types/home.types';

const HOME_CONTENT: HomeContent = {
  title: 'Bienvenido',
  subtitle: 'Inicio de la experiencia',
  description:
    'Esta sección centraliza la información inicial para continuar con el flujo principal.',
};

/**
 * Implementación concreta del contrato de datos para Home.
 */
export const homeContentService: HomeContentService = {
  getHomeContent: () => HOME_CONTENT,
};

/**
 * Obtiene los datos de contenido para la pantalla Home.
 * @returns Datos listos para ser renderizados por la capa de UI.
 */
export function getHomeContent(): HomeContent {
  return homeContentService.getHomeContent();
}
