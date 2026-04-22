import { quinceInvitacionService } from './quince-invitacion.service';

describe('quinceInvitacionService', () => {
  it('should provide event info', () => {
    const result = quinceInvitacionService.getEventInfo();

    expect(result.honoreeName).toBe('Sofia');
    expect(result.schedule.length).toBeGreaterThan(0);
  });
});
