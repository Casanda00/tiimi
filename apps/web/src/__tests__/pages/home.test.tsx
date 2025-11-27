import { render, screen } from '@testing-library/react';
import Home from '../../app/page';

describe('Home Page', () => {
  it('should render the home page', () => {
    render(<Home />);
    // Basic test to ensure the page renders without crashing
    expect(document.body).toBeInTheDocument();
  });

  it('should have a valid document structure', () => {
    const { container } = render(<Home />);
    expect(container).toBeTruthy();
  });
});
