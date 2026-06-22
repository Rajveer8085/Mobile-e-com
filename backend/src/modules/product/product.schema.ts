import { z } from 'zod';

export const productQuerySchema = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  minPrice: z.coerce.number().int().nonnegative().optional(),
  maxPrice: z.coerce.number().int().nonnegative().optional(),
  sort: z.enum(['newest', 'price_asc', 'price_desc', 'rating']).default('newest'),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(60).default(12),
  includeInactive: z.coerce.boolean().default(false),
});

const imageSchema = z.object({
  url: z.string().url(),
  alt: z.string().max(160).optional().nullable(),
});

export const productBodySchema = z.object({
  name: z.string().trim().min(2).max(140),
  description: z.string().trim().min(1).max(5000),
  price: z.number().int().positive(),
  compareAtPrice: z.number().int().positive().optional().nullable(),
  stock: z.number().int().nonnegative().default(0),
  sku: z.string().trim().max(60).optional().nullable(),
  brand: z.string().trim().max(60).optional().nullable(),
  phoneModel: z.string().trim().max(80).optional().nullable(),
  material: z.string().trim().max(60).optional().nullable(),
  color: z.string().trim().max(40).optional().nullable(),
  categoryId: z.string().min(1),
  isActive: z.boolean().default(true),
  images: z.array(imageSchema).max(8).default([]),
});
