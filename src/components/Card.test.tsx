import { render, screen } from '@testing-library/react';
import Card from './Card';
import { mockCard } from '../__tests__/mockCard';

describe('Card', () => {
  it('should render the card', () => {
    render(<Card item={mockCard} />);
    expect(screen.getByText(/Test Title/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Culture/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Dated/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Technique/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Person 1/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Person 2/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Test Format 1/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Test Format 2/i)).toBeInTheDocument();
    expect(screen.getByText(/palette colors/i)).toBeInTheDocument();
    expect(screen.getByTestId('color-red')).toBeInTheDocument();
    expect(screen.getByTestId('color-blue')).toBeInTheDocument();
  });
});
