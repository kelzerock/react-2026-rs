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
      <div className="break-inside-avoid p-1 border border-gray-300 rounded-sm mb-[10px]">
        {title && (
          <h2>
            Title: <span className="font-medium">{title}</span>
          </h2>
        )}
        {culture && (
          <p>
            Culture: <span className="font-medium">{culture}</span>
          </p>
        )}
        {dated && (
          <p>
            Dated: <span className="font-medium">{dated}</span>
          </p>
        )}
        {technique && (
          <p>
            Technique: <span className="font-medium">{technique}</span>
          </p>
        )}
        {people && people.length > 0 && (
          <>
            <p>Related people:</p>
            <ul className="pl-5 list-disc">
              {people.map((person) => {
                return <li key={person.name}>{person.name}</li>;
              })}
            </ul>
          </>
        )}
        {images &&
          images.length > 0 &&
          images.map((image) => {
            return (
              <img
                key={image.baseimageurl}
                src={image.baseimageurl}
                alt={image.format}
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
                  (color.percent * 100).toString()
                );
                return (
                  <span
                    className="h-full"
                    style={{
                      backgroundColor: color.color,
                      flex: percent,
                    }}
                    key={color.color}
                    data-testid={`color-${color.color}`}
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
