import { planeePacksService } from './planee-packs.service';

describe('planeePacksService', () => {
  it('should return all key landing sections', () => {
    const content = planeePacksService.getLandingContent();

    expect(content.hero.title).toContain('Invitaciones digitales');
    expect(content.includes.items.length).toBe(5);
    expect(content.packs.packs.length).toBe(3);
    expect(content.examples.buttons.length).toBe(3);
    expect(content.steps.steps.length).toBe(3);
    expect(content.differential.items.length).toBe(4);
  });
});
