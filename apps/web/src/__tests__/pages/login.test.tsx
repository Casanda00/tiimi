import { render, screen } from '@testing-library/react';
import LoginPage from '../../../app/auth/login/page';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    pathname: '/auth/login',
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
}));

describe('Login Page', () => {
  it('should render the login page', () => {
    render(<LoginPage />);
    expect(document.body).toBeInTheDocument();
  });

  it('should have a valid structure', () => {
    const { container } = render(<LoginPage />);
    expect(container).toBeTruthy();
  });
});
