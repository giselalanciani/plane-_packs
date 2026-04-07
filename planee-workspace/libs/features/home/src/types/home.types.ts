/**
 * Idiomas disponibles para la experiencia principal.
 */
export type HomeLanguage = 'es' | 'en';

/**
 * Identificadores posibles para las categorías del menú.
 */
export type MenuCategoryId = 'starters' | 'mains' | 'desserts' | 'drinks';

/**
 * Representa un plato individual dentro del menú.
 */
export interface MenuDish {
  id: string;
  name: string;
  description: string;
  price: string;
}

/**
 * Agrupa platos bajo una categoría navegable.
 */
export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  items: MenuDish[];
}

/**
 * Representa el contenido completo mostrado en la vista Home.
 */
export interface HomeContent {
  title: string;
  subtitle: string;
  categories: MenuCategory[];
}

/**
 * Representa una opción disponible en el selector de idioma.
 */
export interface HomeLanguageOption {
  code: HomeLanguage;
  label: string;
}

/**
 * Define el estado de presentación consumido por la capa de UI.
 */
export interface HomeViewModel {
  content: HomeContent;
  currentLanguage: HomeLanguage;
  availableLanguages: HomeLanguageOption[];
  currentCategoryId: MenuCategoryId;
  screenReaderDescription: string;
  onLanguageChange: (language: HomeLanguage) => void;
  onCategoryChange: (categoryId: MenuCategoryId) => void;
}

/**
 * Contrato de la capa de datos para obtener contenido de Home.
 */
export interface HomeContentService {
  getHomeContent: (language: HomeLanguage) => HomeContent;
}
