import homeContentSource from '../data/home-content.datasource';
import {
  RawHomeContent,
  RawHomeContentByLanguage,
  RawMenuCategory,
  RawMenuItem,
} from '../data/home-content.schema';
import {
  HomeContent,
  HomeContentService,
  HomeLanguage,
  MenuCategory,
  MenuCategoryId,
  MenuDish,
  MenuDishTone,
} from '../types/home.types';

export const DEFAULT_HOME_LANGUAGE: HomeLanguage = 'es';

const HOME_CONTENT_SOURCE = homeContentSource as RawHomeContentByLanguage;

/**
 * Verifica si el id recibido pertenece al conjunto permitido de categorías.
 * @param categoryId Identificador recibido desde la fuente JSON.
 * @returns Verdadero cuando el id es una categoría válida del dominio.
 */
function isMenuCategoryId(categoryId: string): categoryId is MenuCategoryId {
  return (
    categoryId === 'starters' ||
    categoryId === 'mains' ||
    categoryId === 'desserts' ||
    categoryId === 'drinks'
  );
}

/**
 * Normaliza el tono visual del ítem y aplica un valor seguro por defecto.
 * @param tone Tono opcional informado por la fuente.
 * @returns Tono visual compatible con la UI.
 */
function resolveDishTone(tone?: MenuDishTone): MenuDishTone {
  return tone ?? 'earth';
}

/**
 * Mapea un ítem crudo del JSON a la entidad de dominio usada por la UI.
 * @param rawItem Ítem en formato fuente (`titulo`, `descripcion`, `precio`).
 * @returns Ítem listo para consumir por el render del menú.
 */
function mapMenuItem(rawItem: RawMenuItem): MenuDish {
  return {
    id: rawItem.id,
    name: rawItem.titulo,
    description: rawItem.descripcion,
    price: rawItem.precio,
    badge: rawItem.badge ?? '',
    visualHint: rawItem.visualHint ?? '',
    tone: resolveDishTone(rawItem.tone),
  };
}

/**
 * Mapea una categoría del JSON con estructura `menu -> secciones -> items`.
 * @param rawCategory Categoría cruda proveniente de la fuente encapsulada.
 * @returns Categoría de dominio compatible con Home.
 */
function mapMenuCategory(rawCategory: RawMenuCategory): MenuCategory {
  const mappedSections = rawCategory.secciones.map((section) => ({
    id: section.id,
    label: section.label,
    items: section.items.map(mapMenuItem),
  }));

  return {
    id: isMenuCategoryId(rawCategory.id) ? rawCategory.id : 'starters',
    label: rawCategory.label,
    description: rawCategory.description,
    icon: rawCategory.icon,
    items:
      rawCategory.id === 'drinks'
        ? []
        : mappedSections.flatMap((section) => section.items),
    subcategories: rawCategory.id === 'drinks' ? mappedSections : undefined,
  };
}

/**
 * Mapea el contenido completo de un idioma desde la fuente JSON al dominio.
 * @param rawContent Contenido en formato datasource.
 * @returns Contenido normalizado para Home.
 */
function mapHomeContent(rawContent: RawHomeContent): HomeContent {
  return {
    restaurantName: rawContent.restaurantName,
    hero: rawContent.hero,
    intro: rawContent.intro,
    values: rawContent.values,
    footer: rawContent.footer,
    categories: rawContent.menu.map(mapMenuCategory),
  };
}

const HOME_CONTENT: Record<HomeLanguage, HomeContent> = {
  es: mapHomeContent(HOME_CONTENT_SOURCE.es),
  en: mapHomeContent(HOME_CONTENT_SOURCE.en),
};

/**
 * Implementación concreta del contrato de datos para Home.
 */
export const homeContentService: HomeContentService = {
  getHomeContent: (language = DEFAULT_HOME_LANGUAGE) =>
    HOME_CONTENT[language] ?? HOME_CONTENT[DEFAULT_HOME_LANGUAGE],
};

/**
 * Obtiene los datos de contenido para la pantalla Home.
 * @param language Idioma solicitado para la landing.
 * @returns Datos listos para ser renderizados por la capa de UI.
 */
export function getHomeContent(
  language: HomeLanguage = DEFAULT_HOME_LANGUAGE
): HomeContent {
  return homeContentService.getHomeContent(language);
}
