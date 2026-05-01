import z from 'zod';
import {
  ItemAuthorSchema,
  ItemExhibitionSchema,
  ItemImageSchema,
  NavigationSchema,
  ResponseSchema,
} from '../scheme/scheme';

export type ResponseType = z.infer<typeof ResponseSchema>;
export type NavigationType = z.infer<typeof NavigationSchema>;
export type ItemExhibitionType = z.infer<typeof ItemExhibitionSchema>;
export type ItemImageType = z.infer<typeof ItemImageSchema>;
export type ItemAuthorType = z.infer<typeof ItemAuthorSchema>;
