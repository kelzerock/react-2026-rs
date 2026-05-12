import { render, screen } from '@testing-library/react';
import SearchPanel from './SearchPanel';

describe('SearchPanel', () => {
  it('should render the search panel', () => {
    render(<SearchPanel initialSearch="" />);
    expect(screen.getByTestId('search-input')).toBeInTheDocument();
  });

  it('should render the search panel with the correct initial search', () => {
    render(<SearchPanel initialSearch="test" />);
    expect(screen.getByTestId('search-input')).toHaveValue('test');
  });
});
