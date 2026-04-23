import { quinceInvitacionService } from './quince-invitacion.service';

describe('quinceInvitacionService', () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    if (originalFetch) {
      global.fetch = originalFetch;
    } else {
      Object.defineProperty(global, 'fetch', {
        value: undefined,
        writable: true,
        configurable: true,
      });
    }

    jest.restoreAllMocks();
  });

  it('should provide event info', () => {
    const result = quinceInvitacionService.getEventInfo();

    expect(result.honoreeName).toBe('FRAN');
    expect(result.galleryImages.length).toBeGreaterThan(0);
  });

  it('should post the RSVP payload to the Google Apps Script endpoint', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({} as Response);

    global.fetch = fetchSpy as typeof fetch;

    await quinceInvitacionService.submitRsvp({
      nombre: 'Fran',
      adultos: 2,
      menores: 1,
      nombres: 'Fran, Marta y Tomi',
      restricciones: 'Sin TACC',
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://script.google.com/macros/s/AKfycbwjJwDRdSX1gb2vnrD6UgR22z2XFP0VqPgoX1cry5tW7QHKYub0nR5mQI7Ki_KlJNEL/exec',
      {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
          tipo: 'rsvp',
          nombre: 'Fran',
          adultos: 2,
          menores: 1,
          nombres: 'Fran, Marta y Tomi',
          restricciones: 'Sin TACC',
        }),
      }
    );
  });

  it('should post the message payload to the Google Apps Script endpoint', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({} as Response);

    global.fetch = fetchSpy as typeof fetch;

    await quinceInvitacionService.submitMessage({
      nombre: 'Fran',
      mensaje: 'Te quiero mucho',
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://script.google.com/macros/s/AKfycbwjJwDRdSX1gb2vnrD6UgR22z2XFP0VqPgoX1cry5tW7QHKYub0nR5mQI7Ki_KlJNEL/exec',
      {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
          tipo: 'mensaje',
          nombre: 'Fran',
          mensaje: 'Te quiero mucho',
        }),
      }
    );
  });

  it('should fetch messages as array from endpoint', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: '1',
          nombre: 'Ana',
          mensaje: 'Feliz cumple',
          aprobado: true,
        },
      ],
    } as Response);

    global.fetch = fetchSpy as typeof fetch;

    const result = await quinceInvitacionService.getMessages();

    expect(fetchSpy).toHaveBeenCalled();
    expect(result).toHaveLength(1);
    expect(result[0]?.nombre).toBe('Ana');
    expect(result[0]?.aprobado).toBe(true);
  });

  it('should fetch messages from object payload when backend wraps data', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        messages: [
          {
            id: '2',
            nombre: 'Luis',
            mensaje: 'Que la pases genial',
            aprobado: true,
          },
        ],
      }),
    } as Response);

    global.fetch = fetchSpy as typeof fetch;

    const result = await quinceInvitacionService.getMessages();

    expect(result).toHaveLength(1);
    expect(result[0]?.nombre).toBe('Luis');
  });

  it('should normalize string approval values from backend', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        mensajes: [
          {
            id: '10',
            nombre: 'Sofi',
            mensaje: 'Hermosa noche',
            aprobacion: 'si',
          },
          {
            id: '11',
            nombre: 'Carlos',
            mensaje: 'Pendiente',
            aprobacion: 'no',
          },
        ],
      }),
    } as Response);

    global.fetch = fetchSpy as typeof fetch;

    const result = await quinceInvitacionService.getMessages();

    expect(result).toHaveLength(2);
    expect(result[0]?.aprobado).toBe(true);
    expect(result[1]?.aprobado).toBe(false);
  });
});
