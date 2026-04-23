import { render, screen } from '@testing-library/react';
import { DressCodeSection } from './dress-code-section';

describe('DressCodeSection', () => {
  it('should render the component', () => {
    render(<DressCodeSection />);

    expect(screen.getByText(/Dress Code/i)).toBeTruthy();
  });

  it('should display the dress code title', () => {
    render(<DressCodeSection />);

    expect(screen.getByText(/Elegante/)).toBeTruthy();
  });

  it('should show the suggestion for silver details', () => {
    render(<DressCodeSection />);

    expect(screen.getByText(/Se sugiere respetar una estética acorde/i)).toBeTruthy();
  });

  it('should display the special Argentina section', () => {
    render(<DressCodeSection />);

    expect(screen.getByText(/Momento especial/)).toBeTruthy();
    expect(screen.getByText(/En un momento de la noche vamos a compartir algo único/)).toBeTruthy();
    expect(screen.getByText(/Si tenés camiseta de Argentina/)).toBeTruthy();
    expect(screen.getByText(/traela\./i)).toBeTruthy();
  });

  it('should have proper semantic structure', () => {
    const { container } = render(<DressCodeSection />);

    const section = container.querySelector('section');
    expect(section).toBeTruthy();
  });
});
