import { HomeContent, HomeContentService, HomeLanguage } from '../types/home.types';

export const DEFAULT_HOME_LANGUAGE: HomeLanguage = 'es';

const HOME_CONTENT: Record<HomeLanguage, HomeContent> = {
  es: {
    restaurantName: 'El Probador',
    hero: {
      eyebrow: 'Carta de Estación',
      year: '2026',
      titleLead: 'Carta de',
      titleAccent: 'Estación',
      description: 'Ingredientes frescos de temporada, sabores que inspiran cada servicio.',
      menuCtaLabel: 'Ver carta',
      bookingCtaLabel: 'Reservar mesa',
    },
    intro: {
      eyebrow: 'Nuestra',
      titleLead: 'Propuesta',
      titleAccent: 'Gastronómica',
      description:
        'Cada plato es una celebración de los productos de la tierra en su mejor momento.',
    },
    values: [
      {
        id: 'signature-cuisine',
        icon: '👨‍🍳',
        title: 'Cocina de Autor',
        description:
          'Técnicas modernas aplicadas a recetas de raíz con respeto absoluto por el producto.',
      },
      {
        id: 'seasonal-rhythm',
        icon: '🍃',
        title: 'Temporada',
        description:
          'La carta cambia con las estaciones para ofrecerle lo mejor de cada época.',
      },
    ],
    footer: {
      titleLead: 'Carta de',
      titleAccent: 'Estación',
      note: 'Experiencia gastronómica · 2026',
      reservationsLabel: 'Reservas',
      reservationsPhone: '+34 900 000 000',
      openingHours: 'Lun – Dom · 13:00 – 16:00 · 20:00 – 23:30',
      rights: '© 2026 · Todos los derechos reservados',
    },
    categories: [
      {
        id: 'starters',
        label: 'Entradas',
        description: 'Frescura, contraste y producto de temporada para abrir la experiencia.',
        icon: '🌿',
        items: [
          {
            id: 'gazpacho-tomate',
            name: 'Gazpacho de Tomate y Albahaca',
            description:
              'Sopa fría con tomates maduros de temporada, albahaca fresca y aceite de oliva virgen extra.',
            price: '€ 9',
            badge: 'Vegano',
            visualHint: 'Tomate · Albahaca',
            tone: 'garden',
          },
          {
            id: 'remolacha-cabra',
            name: 'Remolachas Curadas y Queso de Cabra',
            description:
              'Remolachas asadas, queso de cabra batido, pistachos y un toque de cítricos.',
            price: '€ 12',
            badge: 'Temporada',
            visualHint: 'Remolacha · Cítricos',
            tone: 'berry',
          },
          {
            id: 'alcachofas-jerez',
            name: 'Alcachofas Confitadas y Jerez',
            description:
              'Alcachofas tiernas con crema suave, limón preservado y vinagreta de Jerez.',
            price: '€ 13',
            badge: 'Chef',
            visualHint: 'Alcachofa · Jerez',
            tone: 'earth',
          },
        ],
      },
      {
        id: 'mains',
        label: 'Principales',
        description: 'Platos centrales con técnica, profundidad y equilibrio estacional.',
        icon: '🍽️',
        items: [
          {
            id: 'merluza-azafran',
            name: 'Merluza al Vapor con Azafrán y Almejas',
            description:
              'Merluza delicada, caldo marino al azafrán y almejas abiertas al momento.',
            price: '€ 24',
            badge: 'Mar',
            visualHint: 'Azafrán · Costa',
            tone: 'ocean',
          },
          {
            id: 'cordero-brasa',
            name: 'Costillas de Cordero a la Brasa',
            description:
              'Servidas con boniato asado y jugo reducido de vino tinto con hierbas.',
            price: '€ 28',
            badge: 'Brasa',
            visualHint: 'Cordero · Vino',
            tone: 'sunset',
          },
          {
            id: 'risotto-setas',
            name: 'Risotto Cremoso de Setas y Trufa',
            description:
              'Arroz meloso con setas de estación, mantequilla avellanada y perfume de trufa.',
            price: '€ 22',
            badge: 'Favorito',
            visualHint: 'Setas · Trufa',
            tone: 'earth',
          },
          {
            id: 'pluma-iberica',
            name: 'Pluma Ibérica con Patatas al Romero',
            description:
              'Cerdo ibérico jugoso con patatas crujientes al romero y salsa de ajo negro.',
            price: '€ 26',
            badge: 'Autor',
            visualHint: 'Romero · Ajo Negro',
            tone: 'cocoa',
          },
        ],
      },
      {
        id: 'desserts',
        label: 'Postres',
        description: 'Finales golosos con texturas cremosas, fruta y notas tostadas.',
        icon: '🍮',
        items: [
          {
            id: 'cheesecake-frutos-rojos',
            name: 'Tarta de Queso Cremosa',
            description:
              'Horneada lentamente y servida con coulis de frutos rojos y mantequilla avellanada.',
            price: '€ 9',
            badge: 'Casa',
            visualHint: 'Frutos Rojos · Vainilla',
            tone: 'berry',
          },
          {
            id: 'fondant-chocolate',
            name: 'Fondant de Chocolate Negro',
            description:
              'Corazón fluido, helado de vainilla y caramelo salado recién hecho.',
            price: '€ 10',
            badge: 'Intenso',
            visualHint: 'Chocolate · Caramelo',
            tone: 'cocoa',
          },
          {
            id: 'sorbete-maracuya',
            name: 'Sorbete de Maracuyá y Lima',
            description:
              'Refrescante, cítrico y ligero para cerrar la experiencia con brillo tropical.',
            price: '€ 8',
            badge: 'Fresco',
            visualHint: 'Maracuyá · Lima',
            tone: 'sunset',
          },
        ],
      },
      {
        id: 'drinks',
        label: 'Bebidas',
        description: 'Acompañamientos sin alcohol pensados para realzar cada pase.',
        icon: '🍷',
        items: [
          {
            id: 'agua-natural',
            name: 'Agua Mineral Natural',
            description: 'Botella individual servida fría para acompañar toda la comida.',
            price: '€ 3',
            badge: 'Clásico',
            visualHint: 'Mineral · Fría',
            tone: 'ocean',
          },
          {
            id: 'agua-gas',
            name: 'Agua con Gas',
            description: 'Burbuja fina y refrescante, ideal para limpiar el paladar.',
            price: '€ 3',
            badge: 'Ligera',
            visualHint: 'Burbuja · Frescor',
            tone: 'ocean',
          },
          {
            id: 'citrus-tonic',
            name: 'Citrus Tonic sin Alcohol',
            description: 'Pomelo, limón y romero con final amargo y perfumado.',
            price: '€ 7',
            badge: 'Mocktail',
            visualHint: 'Pomelo · Romero',
            tone: 'sunset',
          },
          {
            id: 'berries-basil',
            name: 'Mocktail de Frutos Rojos y Albahaca',
            description: 'Bebida natural con frutos rojos, albahaca y agua tónica suave.',
            price: '€ 8',
            badge: 'Signature',
            visualHint: 'Berries · Basil',
            tone: 'berry',
          },
        ],
      },
    ],
  },
  en: {
    restaurantName: 'El Probador',
    hero: {
      eyebrow: 'Seasonal Menu',
      year: '2026',
      titleLead: 'Seasonal',
      titleAccent: 'Menu',
      description: 'Fresh seasonal ingredients and warm flavors designed to elevate each service.',
      menuCtaLabel: 'View menu',
      bookingCtaLabel: 'Book a table',
    },
    intro: {
      eyebrow: 'Our',
      titleLead: 'Gastronomic',
      titleAccent: 'Proposal',
      description:
        'Each plate celebrates produce from the land at the very peak of its season.',
    },
    values: [
      {
        id: 'signature-cuisine',
        icon: '👨‍🍳',
        title: 'Signature Cuisine',
        description:
          'Modern technique applied to rooted recipes with deep respect for every ingredient.',
      },
      {
        id: 'seasonal-rhythm',
        icon: '🍃',
        title: 'Seasonality',
        description:
          'The menu evolves with the seasons to offer the finest expression of each moment.',
      },
    ],
    footer: {
      titleLead: 'Seasonal',
      titleAccent: 'Menu',
      note: 'Gastronomic experience · 2026',
      reservationsLabel: 'Reservations',
      reservationsPhone: '+34 900 000 000',
      openingHours: 'Mon – Sun · 13:00 – 16:00 · 20:00 – 23:30',
      rights: '© 2026 · All rights reserved',
    },
    categories: [
      {
        id: 'starters',
        label: 'Starters',
        description: 'Fresh openings built around contrast, brightness and seasonal produce.',
        icon: '🌿',
        items: [
          {
            id: 'gazpacho-tomate',
            name: 'Tomato and Basil Gazpacho',
            description:
              'Chilled soup with ripe seasonal tomatoes, fresh basil and extra virgin olive oil.',
            price: '€ 9',
            badge: 'Vegan',
            visualHint: 'Tomato · Basil',
            tone: 'garden',
          },
          {
            id: 'remolacha-cabra',
            name: 'Cured Beetroot and Goat Cheese',
            description:
              'Roasted beetroot, whipped goat cheese, pistachios and a bright citrus finish.',
            price: '€ 12',
            badge: 'Seasonal',
            visualHint: 'Beetroot · Citrus',
            tone: 'berry',
          },
          {
            id: 'alcachofas-jerez',
            name: 'Confit Artichokes and Sherry',
            description:
              'Tender artichokes with silky cream, preserved lemon and a light sherry vinaigrette.',
            price: '€ 13',
            badge: 'Chef',
            visualHint: 'Artichoke · Sherry',
            tone: 'earth',
          },
        ],
      },
      {
        id: 'mains',
        label: 'Main Courses',
        description: 'Elegant main dishes shaped by technique, warmth and seasonal balance.',
        icon: '🍽️',
        items: [
          {
            id: 'merluza-azafran',
            name: 'Steamed Hake with Saffron and Clams',
            description:
              'Delicate hake, saffron shellfish broth and clams opened to order.',
            price: '€ 24',
            badge: 'Sea',
            visualHint: 'Saffron · Coast',
            tone: 'ocean',
          },
          {
            id: 'cordero-brasa',
            name: 'Grilled Lamb Ribs',
            description:
              'Served with roasted sweet potato and a reduced red wine jus with herbs.',
            price: '€ 28',
            badge: 'Fire',
            visualHint: 'Lamb · Wine',
            tone: 'sunset',
          },
          {
            id: 'risotto-setas',
            name: 'Creamy Mushroom and Truffle Risotto',
            description:
              'Silky rice finished with seasonal mushrooms, brown butter and truffle aroma.',
            price: '€ 22',
            badge: 'Favourite',
            visualHint: 'Mushroom · Truffle',
            tone: 'earth',
          },
          {
            id: 'pluma-iberica',
            name: 'Iberian Pork with Rosemary Potatoes',
            description:
              'Juicy pork cut with crisp rosemary potatoes and a glossy black garlic sauce.',
            price: '€ 26',
            badge: 'Signature',
            visualHint: 'Rosemary · Black Garlic',
            tone: 'cocoa',
          },
        ],
      },
      {
        id: 'desserts',
        label: 'Desserts',
        description: 'A sweet finish with creamy textures, fruit and toasted notes.',
        icon: '🍮',
        items: [
          {
            id: 'cheesecake-frutos-rojos',
            name: 'Creamy Cheesecake',
            description:
              'Slow-baked and plated with red berry coulis and a touch of browned butter.',
            price: '€ 9',
            badge: 'House',
            visualHint: 'Berries · Vanilla',
            tone: 'berry',
          },
          {
            id: 'fondant-chocolate',
            name: 'Dark Chocolate Fondant',
            description:
              'Molten centre, vanilla ice cream and freshly made salted caramel.',
            price: '€ 10',
            badge: 'Rich',
            visualHint: 'Chocolate · Caramel',
            tone: 'cocoa',
          },
          {
            id: 'sorbete-maracuya',
            name: 'Passion Fruit and Lime Sorbet',
            description:
              'Bright, citrusy and refreshing for a clean tropical finish.',
            price: '€ 8',
            badge: 'Fresh',
            visualHint: 'Passion Fruit · Lime',
            tone: 'sunset',
          },
        ],
      },
      {
        id: 'drinks',
        label: 'Drinks',
        description: 'Alcohol-free pairings designed to support every course with elegance.',
        icon: '🍷',
        items: [
          {
            id: 'agua-natural',
            name: 'Still Mineral Water',
            description: 'Single chilled bottle served throughout the experience.',
            price: '€ 3',
            badge: 'Classic',
            visualHint: 'Mineral · Cold',
            tone: 'ocean',
          },
          {
            id: 'agua-gas',
            name: 'Sparkling Water',
            description: 'Fine bubbles and refreshing lift, ideal between courses.',
            price: '€ 3',
            badge: 'Light',
            visualHint: 'Bubbles · Refresh',
            tone: 'ocean',
          },
          {
            id: 'citrus-tonic',
            name: 'Alcohol-Free Citrus Tonic',
            description: 'Grapefruit, lemon and rosemary with a perfumed bitter finish.',
            price: '€ 7',
            badge: 'Mocktail',
            visualHint: 'Grapefruit · Rosemary',
            tone: 'sunset',
          },
          {
            id: 'berries-basil',
            name: 'Red Berry and Basil Mocktail',
            description: 'Natural berries, basil and soft tonic water served over ice.',
            price: '€ 8',
            badge: 'Signature',
            visualHint: 'Berries · Basil',
            tone: 'berry',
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
