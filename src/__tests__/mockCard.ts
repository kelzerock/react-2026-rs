import type { ItemExhibitionType } from '../type/types';

export const mockCard: ItemExhibitionType = {
  id: 1,
  title: 'Test Title',
  culture: 'Test Culture',
  dated: 'Test Dated',
  technique: 'Test Technique',
  people: [
    { name: 'Test Person 1', role: 'Test Role 1' },
    { name: 'Test Person 2', role: 'Test Role 2' },
  ],
  colors: [
    { color: 'red', percent: 10 },
    { color: 'blue', percent: 20 },
  ],
  images: [
    { baseimageurl: 'image1.jpg', format: 'Test Format 1' },
    { baseimageurl: 'image2.jpg', format: 'Test Format 2' },
  ],
};
