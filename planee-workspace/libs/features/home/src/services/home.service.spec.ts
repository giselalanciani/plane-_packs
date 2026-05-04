import { getHomeContent, homeContentService } from './home.service';

describe('getHomeContent', () => {
  /**
   * Verifica que el servicio devuelve la estructura real de la carta de estación en español.
   */
  it('debe devolver el contenido editorial esperado para El Probador en español', () => {
    const result = getHomeContent('es');

    expect(result.restaurantName).toBe('El Probador');
    expect(result.hero.titleAccent).toBe('Estación');
    expect(result.categories.length).toBeGreaterThan(0);
    expect(result.categories[0].items[0]?.name).toContain('Pixos');
    expect(result.categories[3]?.subcategories?.some((section) => section.label === 'Vinos tintos')).toBe(true);
  });

  /**
   * Verifica que la implementación concreta expone la carta en inglés.
   */
  it('debe exponer getHomeContent desde el servicio concreto en inglés', () => {
    const result = homeContentService.getHomeContent('en');

    expect(result.hero.titleLead).toBe('Seasonal');
    expect(result.footer.openingHours).toContain('Mon');
    expect(result.categories[1]?.items[0]?.name).toContain('Veal milanese');
  });
});
