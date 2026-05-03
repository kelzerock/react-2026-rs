import React from 'react';
import Card from './Card';
class CardList extends React.Component {
  render() {
    return (
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4">
        {this.props.items.map((item) => {
          return <Card key={item.id} item={item} />;
        })}
      </div>
    );
  }
}
export default CardList;
