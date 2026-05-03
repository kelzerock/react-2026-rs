import React from 'react';
import type { ItemExhibitionType } from '../type/types';

type Props = {
  item: ItemExhibitionType;
};

class Card extends React.Component<Props> {
  render() {
    const {
      item: { title, culture, dated, technique, people, images, colors },
    } = this.props;
    return (
      <div className="break-inside-avoid">
        <h2>{title}</h2>
        <p>{culture}</p>
        <p>{dated}</p>
        <p>{technique}</p>
        {people?.map((person) => {
          return <p key={person.name}>{person.name}</p>;
        })}
        {images &&
          images.length > 0 &&
          images.map((image) => {
            return (
              <img
                key={image.baseimageurl}
                src={image.baseimageurl || ''}
                alt={image.format || 'Image'}
              />
            );
          })}
        {colors && colors.length > 0 && (
          <div className="mt-3">
            <p className="text-sm text-gray-500 font-semibold mb-1">
              Palette colors
            </p>
            <div className="flex h-5 p-1 border border-gray-300 rounded-sm">
              {colors.map((color) => {
                const percent = Number.parseInt(
                  ((color.percent ?? 0) * 100).toString()
                );
                return (
                  <span
                    className="h-full"
                    style={{
                      backgroundColor: color.color || '',
                      flex: percent,
                    }}
                    key={color.color}
                  ></span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Card;
