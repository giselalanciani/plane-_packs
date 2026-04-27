import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from './app';

describe('App', () => {
  it('should render lazy feature route', async () => {
    const { findByText } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(
      await findByText(/Invitaciones digitales que hacen que tu evento empiece antes/i)
    ).toBeTruthy();
  });
});
