import { render, screen } from '@testing-library/react';
import ErrorFallback from './ErrorFallback';

describe('ErrorFallback', () => {
  it('should render the error fallback', () => {
    render(<ErrorFallback />);
    expect(screen.getByText('Something went wrong.')).toBeInTheDocument();
  });
});
