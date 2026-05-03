import z from 'zod';

export const NavigationSchema = z.object({
  totalrecordsperquery: z.number().nullable().optional(),
  totalrecords: z.number().nullable().optional(),
  pages: z.number().nullable().optional(),
  page: z.number().nullable().optional(),
  next: z.string().nullable().optional(),
  prev: z.string().nullable().optional(),
  responsetime: z.string().nullable().optional(),
});

export const ItemImageSchema = z.object({
  baseimageurl: z.string().nullable().optional(),
  format: z.string().nullable().optional(),
});

export const ItemAuthorSchema = z.object({
  displaydate: z.string().nullable().optional(),
  name: z.string().nullable().optional(),
  role: z.string().nullable().optional(),
});

export const ImageSchema = z.object({
  color: z.string().nullable().optional(),
  percent: z.number().nullable().optional(),
});

export const ItemExhibitionSchema = z.object({
  colors: z.array(ImageSchema).nullable().optional(),
  culture: z.string().nullable().optional(),
  dated: z.string().nullable().optional(),
  images: z.array(ItemImageSchema).nullable().optional(),
  people: z.array(ItemAuthorSchema).nullable().optional(),
  technique: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  id: z.number().nullable().optional(),
});

export const ResponseSchema = z.object({
  info: NavigationSchema.nullable().optional(),
  records: z.array(ItemExhibitionSchema).nullable().optional(),
});
