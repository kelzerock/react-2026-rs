import React from 'react';
import { ItemExhibitionType } from '../type/types';

type Props = {
  item: ItemExhibitionType;
};

class Card extends React.Component<Props> {
  render() {
    const {
      item: { title, culture, dated, technique, people, images, colors },
    } = this.props;
    return (
      <div>
        <h2>{title}</h2>
        <p>{culture}</p>
        <p>{dated}</p>
        <p>{technique}</p>
        {people?.map((person) => {
          return <p key={person.name}>{person.name}</p>;
        })}
        {images.map((image) => {
          return (
            <img
              key={image.baseimageurl}
              src={image.baseimageurl}
              alt={image.format}
            />
          );
        })}
        {colors.length > 0 && (
          <div className="flex p-1 border border-gray-300 rounded-sm">
            {colors.map((color) => {
              const percent = Number.parseInt((color.percent * 100).toString());
              return (
                <span
                  className={`block h-4 grow-[${percent}] shrink-0 basis-[${percent}%]`}
                  style={{ backgroundColor: color.color }}
                  key={color.color}
                >
                  {percent}%
                </span>
              );
            })}
          </div>
        )}
      </div>
    );
  }
}

export default Card;
