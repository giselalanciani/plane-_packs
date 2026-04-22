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
});
