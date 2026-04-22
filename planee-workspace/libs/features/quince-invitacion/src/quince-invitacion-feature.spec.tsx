import { render, screen } from '@testing-library/react';

import { QuinceInvitacionFeature } from './quince-invitacion-feature';

describe('QuinceInvitacionFeature', () => {
  it('should render invitation landing title', () => {
    render(<QuinceInvitacionFeature />);

    expect(screen.getByRole('heading', { name: /Sofia 15/i })).toBeTruthy();
  });
});
