import { render, screen } from '@testing-library/react';
import CardList from './CardList';
import { mockCard } from '../__tests__/mockCard';

describe('CardList', () => {
  it('should render the card list', () => {
    render(<CardList items={[mockCard]} />);

    const cardList = screen.getByTestId('card-list');
    expect(cardList).toBeInTheDocument();
    expect(cardList).not.toBeEmptyDOMElement();
    expect(cardList.children).toHaveLength(1);
  });

  it('should render the card list with the correct number of cards', () => {
    render(<CardList items={[mockCard, mockCard, mockCard]} />);
    const cardList = screen.getByTestId('card-list');
    expect(cardList).toBeInTheDocument();
    expect(cardList).not.toBeEmptyDOMElement();
    expect(cardList.children).toHaveLength(3);
  });

  it('should not render the card list if the items are empty', () => {
    render(<CardList items={[]} />);
    const cardList = screen.getByTestId('card-list');
    expect(cardList).toBeInTheDocument();
    expect(cardList).toBeEmptyDOMElement();
  });
});
