import { parseHomeContentDatasource } from './home-content.schema';

describe('parseHomeContentDatasource', () => {
  /**
   * Verifica que la validación acepte una estructura mínima correcta en ambos idiomas.
   */
  it('debe parsear datasource válido para es y en', () => {
    const validSource = {
      es: {
        restaurantName: 'El Probador',
        hero: {
          titleLead: 'Carta de',
          titleAccent: 'Estación',
          description: 'Desc',
          menuCtaLabel: 'Ver carta',
          bookingCtaLabel: 'Reservar',
        },
        intro: {
          eyebrow: 'Nuestra',
          titleLead: 'Propuesta',
          titleAccent: 'Gastronómica',
          description: 'Desc',
        },
        values: [],
        footer: {
          titleLead: 'Carta',
          titleAccent: 'Estación',
          note: 'Nota',
          openingHours: 'Horario',
          address: 'Dirección',
          rights: 'Derechos',
        },
        menu: [
          {
            id: 'starters',
            label: 'Entradas',
            description: 'Desc',
            icon: 'leaf',
            secciones: [
              {
                id: 'general',
                label: 'General',
                items: [
                  {
                    id: 'item-1',
                    titulo: 'Título',
                    descripcion: 'Descripción',
                    precio: '$1',
                    tone: 'earth',
                  },
                ],
              },
            ],
          },
        ],
      },
      en: {
        restaurantName: 'El Probador',
        hero: {
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          description: 'Desc',
          menuCtaLabel: 'View menu',
          bookingCtaLabel: 'Book',
        },
        intro: {
          eyebrow: 'Our',
          titleLead: 'Gastronomic',
          titleAccent: 'Proposal',
          description: 'Desc',
        },
        values: [],
        footer: {
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          note: 'Note',
          openingHours: 'Hours',
          address: 'Address',
          rights: 'Rights',
        },
        menu: [
          {
            id: 'starters',
            label: 'Starters',
            description: 'Desc',
            icon: 'leaf',
            secciones: [
              {
                id: 'general',
                label: 'General',
                items: [
                  {
                    id: 'item-1',
                    titulo: 'Title',
                    descripcion: 'Description',
                    precio: '$1',
                    tone: 'earth',
                  },
                ],
              },
            ],
          },
        ],
      },
    };

    const result = parseHomeContentDatasource(validSource);

    expect(result.es.menu[0]?.secciones[0]?.items[0]?.titulo).toBe('Título');
    expect(result.en.menu[0]?.secciones[0]?.items[0]?.titulo).toBe('Title');
  });

  /**
   * Verifica que la validación rechace ítems sin precio requerido.
   */
  it('debe fallar cuando falta precio en un item', () => {
    const invalidSource = {
      es: {
        restaurantName: 'El Probador',
        hero: {
          titleLead: 'Carta de',
          titleAccent: 'Estación',
          description: 'Desc',
          menuCtaLabel: 'Ver carta',
          bookingCtaLabel: 'Reservar',
        },
        intro: {
          eyebrow: 'Nuestra',
          titleLead: 'Propuesta',
          titleAccent: 'Gastronómica',
          description: 'Desc',
        },
        values: [],
        footer: {
          titleLead: 'Carta',
          titleAccent: 'Estación',
          note: 'Nota',
          openingHours: 'Horario',
          address: 'Dirección',
          rights: 'Derechos',
        },
        menu: [
          {
            id: 'starters',
            label: 'Entradas',
            description: 'Desc',
            icon: 'leaf',
            secciones: [
              {
                id: 'general',
                label: 'General',
                items: [
                  {
                    id: 'item-1',
                    titulo: 'Título',
                    descripcion: 'Descripción',
                  },
                ],
              },
            ],
          },
        ],
      },
      en: {
        restaurantName: 'El Probador',
        hero: {
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          description: 'Desc',
          menuCtaLabel: 'View menu',
          bookingCtaLabel: 'Book',
        },
        intro: {
          eyebrow: 'Our',
          titleLead: 'Gastronomic',
          titleAccent: 'Proposal',
          description: 'Desc',
        },
        values: [],
        footer: {
          titleLead: 'Seasonal',
          titleAccent: 'Menu',
          note: 'Note',
          openingHours: 'Hours',
          address: 'Address',
          rights: 'Rights',
        },
        menu: [],
      },
    };

    expect(() => parseHomeContentDatasource(invalidSource)).toThrow(
      'home.es.menu[0].secciones[0].items[0].precio'
    );
  });
});
