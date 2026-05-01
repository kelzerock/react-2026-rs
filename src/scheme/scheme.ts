import z from 'zod';

export const NavigationSchema = z.object({
  totalrecordsperquery: z.number(),
  totalrecords: z.number(),
  pages: z.number(),
  page: z.number(),
  next: z.string().nullable().optional(),
  prev: z.string().nullable().optional(),
  responsetime: z.string(),
});

export const ItemImageSchema = z.object({
  baseimageurl: z.string(),
  format: z.string(),
});

export const ItemAuthorSchema = z.object({
  displaydate: z.string().nullable().optional(),
  name: z.string().nullable().optional(),
  role: z.string().nullable().optional(),
});

export const ImageSchema = z.object({
  color: z.string(),
  percent: z.number(),
});

export const ItemExhibitionSchema = z.object({
  colors: z.array(ImageSchema).optional(),
  culture: z.string(),
  dated: z.string().nullable().optional(),
  images: z.array(ItemImageSchema).optional(),
  people: z.array(ItemAuthorSchema).optional(),
  technique: z.string().nullable().optional(),
  title: z.string(),
  id: z.number(),
});

export const ResponseSchema = z.object({
  info: NavigationSchema,
  records: z.array(ItemExhibitionSchema),
});
