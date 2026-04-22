import { act, render, screen } from '@testing-library/react';

import { QuinceInvitacionFeature } from './quince-invitacion-feature';

class IntersectionObserverMock {
  disconnect() {
    return undefined;
  }

  observe() {
    return undefined;
  }

  unobserve() {
    return undefined;
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: IntersectionObserverMock,
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn().mockResolvedValue(undefined),
});

describe('QuinceInvitacionFeature', () => {
  it('should render invitation landing title', async () => {
    render(<QuinceInvitacionFeature />);

    await act(async () => {
      await Promise.resolve();
    });

    expect(screen.getByRole('heading', { level: 1, name: /FRAN/i })).toBeTruthy();
  });
});
