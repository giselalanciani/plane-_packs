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
    const fetchSpy = jest.fn().mockResolvedValue({
      ok: true,
      type: 'opaque',
    } as Response);

    global.fetch = fetchSpy as typeof fetch;

    await quinceInvitacionService.submitRsvp({
      nombre: 'Fran',
      adultos: 2,
      menores: 1,
      nombres: 'Fran, Marta y Tomi',
      restricciones: 'Sin TACC',
    });

    expect(fetchSpy).toHaveBeenCalledWith(
      'https://script.google.com/macros/s/AKfycbzV_5j0oFb0lUwbN52K4G3wJuuzdHRKUYnP_gKRf4Sj6LsiVG0IAbKEHe9Z2W-pm0WAyA/exec',
      {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: 'Fran',
          adultos: 2,
          menores: 1,
          nombres: 'Fran, Marta y Tomi',
          restricciones: 'Sin TACC',
        }),
      }
    );
  });

  it('should throw an error when the endpoint returns a failed response', async () => {
    const fetchSpy = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      type: 'basic',
    } as Response);

    global.fetch = fetchSpy as typeof fetch;

    await expect(
      quinceInvitacionService.submitRsvp({
        nombre: 'Fran',
        adultos: 2,
        menores: 0,
        nombres: 'Fran',
        restricciones: '',
      })
    ).rejects.toThrow('No se pudo registrar la confirmación.');
  });
});
