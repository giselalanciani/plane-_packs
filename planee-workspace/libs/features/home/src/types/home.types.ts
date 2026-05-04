/**
 * Idiomas disponibles para la experiencia principal.
 */
export type HomeLanguage = 'es' | 'en';

/**
 * Identificadores posibles para las categorías del menú.
 */
export type MenuCategoryId = 'starters' | 'mains' | 'desserts' | 'drinks';

/**
 * Paletas decorativas disponibles para presentar cada plato.
 */
export type MenuDishTone = 'garden' | 'sunset' | 'ocean' | 'earth' | 'berry' | 'cocoa';

/**
 * Representa un plato individual dentro del menú.
 */
export interface MenuDish {
  id: string;
  name: string;
  description: string;
  price: string;
  badge: string;
  visualHint: string;
  tone: MenuDishTone;
}

/**
 * Agrupa bebidas bajo una subcategoría dentro del menú de bebidas.
 */
export interface DrinkSubcategory {
  id: string;
  label: string;
  items: MenuDish[];
}

/**
 * Agrupa platos bajo una categoría navegable.
 */
export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
  icon: string;
  items: MenuDish[];
  subcategories?: DrinkSubcategory[];
}

/**
 * Representa un bloque editorial de valor dentro de la experiencia.
 */
export interface HomeValue {
  id: string;
  icon: string;
  title: string;
  description: string;
}

/**
 * Contenido editorial para el hero principal.
 */
export interface HomeHeroContent {
  titleLead: string;
  titleAccent: string;
  description: string;
  menuCtaLabel: string;
  bookingCtaLabel: string;
}

/**
 * Contenido descriptivo de la propuesta gastronómica.
 */
export interface HomeIntroContent {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
}

/**
 * Contenido mostrado en el footer y sección de reservas.
 */
export interface HomeFooterContent {
  titleLead: string;
  titleAccent: string;
  note: string;
  reservationsLabel?: string;
  reservationsPhone?: string;
  openingHours: string;
  address: string;
  rights: string;
}

/**
 * Representa el contenido completo mostrado en la vista Home.
 */
export interface HomeContent {
  restaurantName: string;
  hero: HomeHeroContent;
  intro: HomeIntroContent;
  values: HomeValue[];
  footer: HomeFooterContent;
  categories: MenuCategory[];
}

/**
 * Representa una opción disponible en el selector de idioma.
 */
export interface HomeLanguageOption {
  code: HomeLanguage;
  label: string;
  ariaLabel: string;
}

/**
 * Define el estado de presentación consumido por la capa de UI.
 */
export interface HomeViewModel {
  content: HomeContent;
  currentLanguage: HomeLanguage;
  availableLanguages: HomeLanguageOption[];
  currentCategoryId: MenuCategoryId;
  activeCategory: MenuCategory;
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
