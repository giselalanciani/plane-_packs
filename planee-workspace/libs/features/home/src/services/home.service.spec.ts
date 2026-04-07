import { getHomeContent, homeContentService } from './home.service';

describe('getHomeContent', () => {
  /**
   * Verifica que el servicio devuelve la estructura real de la carta de estación en español.
   */
  it('debe devolver el contenido esperado para El Probador en español', () => {
    const result = getHomeContent('es');

    expect(result.title).toBe('Menu El Probador');
    expect(result.subtitle).toBe('Carta del restaurante');
    expect(result.categories.length).toBeGreaterThan(0);
    expect(result.categories[0].items[0]?.name).toContain('Bruschetta');
  });

  /**
   * Verifica que la implementación concreta expone la carta en inglés.
   */
  it('debe exponer getHomeContent desde el servicio concreto en inglés', () => {
    const result = homeContentService.getHomeContent('en');

    expect(result.title).toBe('El Probador Menu');
    expect(result.subtitle).toBe('Restaurant menu');
  });
});
