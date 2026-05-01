import React from 'react';
import { ItemExhibitionType } from '../type/types';
import Card from './Card';

type Props = {
  items: ItemExhibitionType[];
};

class CardList extends React.Component<Props> {
  render() {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {this.props.items.map((item) => {
          return <Card key={item.id} item={item} />;
        })}
      </div>
    );
  }
}

export default CardList;
