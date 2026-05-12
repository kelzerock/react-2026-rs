import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  it('should render the footer', () => {
    render(<Footer />);
    expect(screen.getByText(/RS School 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/Aleksei Zhuchkov/i)).toBeInTheDocument();
  });
});
