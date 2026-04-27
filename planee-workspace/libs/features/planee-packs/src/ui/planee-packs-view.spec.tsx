import { render, screen } from '@testing-library/react';

import { planeePacksService } from '../services/planee-packs.service';
import { PlaneePacksView } from './planee-packs-view';

describe('PlaneePacksView', () => {
  it('should render principal landing content', () => {
    render(
      <PlaneePacksView
        viewModel={{
          content: planeePacksService.getLandingContent(),
          selectedPackId: 'experiencia',
          selectPack: jest.fn(),
        }}
      />
    );

    expect(
      screen.getByText(/Invitaciones digitales que hacen que tu evento empiece antes/i)
    ).toBeTruthy();
    expect(screen.getByText(/Todo lo que necesitas en un solo link/i)).toBeTruthy();
    expect(screen.getByText(/Listo en pocos pasos/i)).toBeTruthy();
  });
});
