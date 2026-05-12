import React from 'react';
import type { ItemExhibitionType } from '../type/types';
import Card from './Card';

type Props = {
  items: ItemExhibitionType[];
};

class CardList extends React.Component<Props> {
  render() {
    return (
      <div
        className="columns-1 md:columns-2 lg:columns-3 gap-[10px]"
        data-testid="card-list"
      >
        {this.props.items.map((item) => {
          return <Card key={item.id} item={item} />;
        })}
      </div>
    );
  }
}

export default CardList;
