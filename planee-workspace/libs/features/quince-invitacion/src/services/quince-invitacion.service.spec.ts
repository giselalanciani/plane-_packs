import { quinceInvitacionService } from './quince-invitacion.service';

describe('quinceInvitacionService', () => {
  it('should provide event info', () => {
    const result = quinceInvitacionService.getEventInfo();

    expect(result.honoreeName).toBe('FRAN');
    expect(result.galleryImages.length).toBeGreaterThan(0);
  });
});
