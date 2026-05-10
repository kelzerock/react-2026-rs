import { render, screen } from '@testing-library/react';
import Spiner from './Spiner';

describe('Spiner', () => {
  it('should render the spiner', () => {
    render(<Spiner />);
    expect(screen.getByTestId('spiner')).toBeInTheDocument();
  });
});
