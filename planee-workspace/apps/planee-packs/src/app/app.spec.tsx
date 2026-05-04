import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import App from './app';

jest.mock('@features/planee-packs', () => ({
  __esModule: true,
  default: () => <div>Planee Packs Mock</div>,
}));

describe('App', () => {
  it('should render lazy feature route', async () => {
    const { findByText } = render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(await findByText(/Planee Packs Mock/i)).toBeTruthy();
  });
});
