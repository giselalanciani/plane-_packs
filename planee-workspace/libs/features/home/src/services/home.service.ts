import { HomeContent, HomeContentService, HomeLanguage } from '../types/home.types';

export const DEFAULT_HOME_LANGUAGE: HomeLanguage = 'es';

const HOME_CONTENT: Record<HomeLanguage, HomeContent> = {
  es: {
    title: 'Menu El Probador',
    subtitle: 'Carta del restaurante',
    categories: [
      {
        id: 'starters',
        label: 'Entradas',
        items: [
          {
            id: 'bruschetta-clasica',
            name: 'Bruschetta clásica',
            description: 'Pan tostado, tomate fresco, ajo y albahaca.',
            price: '$8.500',
          },
          {
            id: 'empanadas-carne',
            name: 'Empanadas de carne cortada a cuchillo',
            description: 'Horneadas, con alioli de limón.',
            price: '$9.200',
          },
          {
            id: 'provoleta-rustica',
            name: 'Provoleta rústica',
            description: 'Queso provolone a la parrilla, chimichurri suave.',
            price: '$10.000',
          },
        ],
      },
      {
        id: 'mains',
        label: 'Principales',
        items: [
          {
            id: 'bife-parrilla',
            name: 'Bife a la parrilla',
            description: 'Con papas rústicas y ensalada criolla.',
            price: '$23.500',
          },
          {
            id: 'pasta-hongos',
            name: 'Pasta fresca con hongos',
            description: 'Salsa cremosa de hongos de estación.',
            price: '$19.900',
          },
          {
            id: 'pesca-limon',
            name: 'Pesca del día al limón',
            description: 'Vegetales asados y manteca cítrica.',
            price: '$21.300',
          },
        ],
      },
      {
        id: 'desserts',
        label: 'Postres',
        items: [
          {
            id: 'flan-casero',
            name: 'Flan casero',
            description: 'Con dulce de leche y crema batida.',
            price: '$7.200',
          },
          {
            id: 'cheesecake-maracuya',
            name: 'Cheesecake de maracuyá',
            description: 'Base crocante y coulis de fruta.',
            price: '$8.400',
          },
        ],
      },
      {
        id: 'drinks',
        label: 'Bebidas',
        items: [
          {
            id: 'vino-copa',
            name: 'Copa de vino de la casa',
            description: 'Tinto o blanco, según disponibilidad.',
            price: '$6.800',
          },
          {
            id: 'limonada-menta',
            name: 'Limonada con menta y jengibre',
            description: 'Preparada en el momento.',
            price: '$5.900',
          },
          {
            id: 'agua-gas',
            name: 'Agua mineral con gas',
            description: 'Botella individual.',
            price: '$3.900',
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
            id: 'bruschetta-clasica',
            name: 'Classic bruschetta',
            description: 'Toasted bread, fresh tomato, garlic, and basil.',
            price: '$8.500',
          },
          {
            id: 'empanadas-carne',
            name: 'Knife-cut beef empanadas',
            description: 'Baked, served with lemon aioli.',
            price: '$9.200',
          },
          {
            id: 'provoleta-rustica',
            name: 'Rustic provoleta',
            description: 'Grilled provolone cheese with mild chimichurri.',
            price: '$10.000',
          },
        ],
      },
      {
        id: 'mains',
        label: 'Main courses',
        items: [
          {
            id: 'bife-parrilla',
            name: 'Grilled beef steak',
            description: 'With rustic potatoes and criolla salad.',
            price: '$23.500',
          },
          {
            id: 'pasta-hongos',
            name: 'Fresh pasta with mushrooms',
            description: 'Creamy seasonal mushroom sauce.',
            price: '$19.900',
          },
          {
            id: 'pesca-limon',
            name: 'Catch of the day with lemon',
            description: 'Roasted vegetables and citrus butter.',
            price: '$21.300',
          },
        ],
      },
      {
        id: 'desserts',
        label: 'Desserts',
        items: [
          {
            id: 'flan-casero',
            name: 'Homemade flan',
            description: 'With dulce de leche and whipped cream.',
            price: '$7.200',
          },
          {
            id: 'cheesecake-maracuya',
            name: 'Passion fruit cheesecake',
            description: 'Crunchy base and fruit coulis.',
            price: '$8.400',
          },
        ],
      },
      {
        id: 'drinks',
        label: 'Drinks',
        items: [
          {
            id: 'vino-copa',
            name: 'House wine by the glass',
            description: 'Red or white, based on availability.',
            price: '$6.800',
          },
          {
            id: 'limonada-menta',
            name: 'Mint and ginger lemonade',
            description: 'Freshly made to order.',
            price: '$5.900',
          },
          {
            id: 'agua-gas',
            name: 'Sparkling mineral water',
            description: 'Individual bottle.',
            price: '$3.900',
          },
        ],
      },
    ],
  },
};

/**
 * Implementación concreta del contrato de datos para Home.
 */
export const homeContentService: HomeContentService = {
  getHomeContent: (language = DEFAULT_HOME_LANGUAGE) => HOME_CONTENT[language],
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
