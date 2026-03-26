import { getHomeContent, homeContentService } from './home.service';

describe('getHomeContent', () => {
  /**
   * Verifica que el servicio devuelve una estructura válida.
   */
  it('debe devolver el contenido esperado para Home', () => {
    const result = getHomeContent();

    expect(result.title).toBe('Bienvenido');
    expect(result.subtitle).toBe('Inicio de la experiencia');
    expect(result.description.length).toBeGreaterThan(0);
  });

  /**
   * Verifica que la implementación concreta respeta el contrato del servicio.
   */
  it('debe exponer getHomeContent desde el servicio concreto', () => {
    const result = homeContentService.getHomeContent();

    expect(result.title).toBe('Bienvenido');
    expect(result.subtitle).toBe('Inicio de la experiencia');
  });
});
