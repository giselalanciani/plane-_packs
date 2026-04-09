import { useCallback, useMemo, useState } from 'react';

import { DEFAULT_HOME_LANGUAGE, homeContentService } from '../services/home.service';
import {
  HomeContentService,
  HomeLanguage,
  HomeLanguageOption,
  HomeViewModel,
  MenuCategoryId,
} from '../types/home.types';

const HOME_LANGUAGE_OPTIONS: HomeLanguageOption[] = [
  { code: 'es', label: 'ES', ariaLabel: 'Español' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
];

/**
 * Obtiene la primera categoría disponible para inicializar la navegación del menú.
 * @param service Servicio con los datos de Home.
 * @returns Identificador de categoría por defecto.
 */
function getInitialCategoryId(service: HomeContentService): MenuCategoryId {
  return service.getHomeContent(DEFAULT_HOME_LANGUAGE).categories[0]?.id ?? 'starters';
}

/**
 * Encapsula la lógica de negocio para preparar el contenido del menú digital.
 * @param service Servicio de datos para obtener el contenido de Home.
 * @returns View model de Home listo para consumir en la UI.
 */
export function useHome(
  service: HomeContentService = homeContentService
): HomeViewModel {
  const [currentLanguage, setCurrentLanguage] =
    useState<HomeLanguage>(DEFAULT_HOME_LANGUAGE);
  const [currentCategoryId, setCurrentCategoryId] = useState<MenuCategoryId>(() =>
    getInitialCategoryId(service)
  );

  /**
   * Cambia el idioma activo de la experiencia.
   * @param language Nuevo idioma seleccionado.
   */
  const onLanguageChange = useCallback((language: HomeLanguage) => {
    setCurrentLanguage(language);
  }, []);

  /**
   * Cambia la categoría activa del menú.
   * @param categoryId Identificador de la categoría seleccionada.
   */
  const onCategoryChange = useCallback((categoryId: MenuCategoryId) => {
    setCurrentCategoryId(categoryId);
  }, []);

  return useMemo(() => {
    const content = service.getHomeContent(currentLanguage);
    const safeCategoryId = content.categories.some(({ id }) => id === currentCategoryId)
      ? currentCategoryId
      : (content.categories[0]?.id ?? 'starters');
    const activeCategory =
      content.categories.find(({ id }) => id === safeCategoryId) ?? content.categories[0];
    const screenReaderDescription =
      currentLanguage === 'es'
        ? `Carta digital del restaurante ${content.restaurantName} con navegación por categorías, platos y reservas.`
        : `${content.restaurantName} digital menu with category navigation, dishes, and reservations.`;

    return {
      content,
      currentLanguage,
      availableLanguages: HOME_LANGUAGE_OPTIONS,
      currentCategoryId: safeCategoryId,
      activeCategory,
      screenReaderDescription,
      onLanguageChange,
      onCategoryChange,
    };
  }, [currentCategoryId, currentLanguage, onCategoryChange, onLanguageChange, service]);
}
