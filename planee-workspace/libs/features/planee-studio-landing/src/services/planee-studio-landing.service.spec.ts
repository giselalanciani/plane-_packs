import {
  getPlaneeStudioLandingContent,
  planeeStudioLandingService,
} from './planee-studio-landing.service';

describe('planeeStudioLandingService', () => {
  it('should expose legacy preview path', () => {
    const content = getPlaneeStudioLandingContent();

    expect(content.legacyPreviewPath).toBe('/legacy/index.html');
  });

  it('should provide service catalog items and hero content', () => {
    const content = planeeStudioLandingService.getContent();

    expect(content.services.items.length).toBeGreaterThan(0);
    expect(content.hero.title.length).toBeGreaterThan(0);
  });
});
