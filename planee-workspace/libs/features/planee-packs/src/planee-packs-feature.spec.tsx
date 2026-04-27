import { render, screen } from '@testing-library/react';

import { PlaneePacksFeature } from './planee-packs-feature';

describe('PlaneePacksFeature', () => {
  it('should render the landing feature', () => {
    render(<PlaneePacksFeature />);

    expect(
      screen.getByText(/Invitaciones digitales que hacen que tu evento empiece antes/i)
    ).toBeTruthy();
  });
});
