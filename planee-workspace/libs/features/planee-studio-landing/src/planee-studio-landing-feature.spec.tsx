import { render, screen } from '@testing-library/react';

import { PlaneeStudioLandingFeature } from './planee-studio-landing-feature';

describe('PlaneeStudioLandingFeature', () => {
  it('should render imported feature shell', () => {
    render(<PlaneeStudioLandingFeature />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain(
      'Diseno digital'
    );
  });
});
