import { render, screen } from '@testing-library/react';

import { AnimatedSection } from './animated-section';

describe('AnimatedSection', () => {
  it('should render children content', () => {
    render(
      <AnimatedSection>
        <p>Contenido animado</p>
      </AnimatedSection>
    );

    expect(screen.getByText(/Contenido animado/i)).toBeTruthy();
  });
});
