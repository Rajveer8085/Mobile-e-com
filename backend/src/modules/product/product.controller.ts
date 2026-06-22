import type { Request, Response } from 'express';
import type { Prisma } from '@prisma/client';
import type { Paginated, Product } from '@mobcover/shared';
import { prisma } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';
import { slugify } from '../../utils/slug';
import { productInclude, serializeProduct } from '../../utils/serializers';

type ProductQuery = {
  q?: string;
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort: 'newest' | 'price_asc' | 'price_desc' | 'rating';
  page: number;
  pageSize: number;
  includeInactive: boolean;
};

const sortMap: Record<ProductQuery['sort'], Prisma.ProductOrderByWithRelationInput> = {
  newest: { createdAt: 'desc' },
  price_asc: { price: 'asc' },
  price_desc: { price: 'desc' },
  rating: { rating: 'desc' },
};

async function uniqueSlug(name: string, ignoreId?: string): Promise<string> {
  const base = slugify(name);
  let slug = base;
  let n = 1;
  // Ensure slug uniqueness without colliding with the record being updated.
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (!existing || existing.id === ignoreId) return slug;
    slug = `${base}-${++n}`;
  }
}

export async function listProducts(req: Request, res: Response) {
  const query = req.query as unknown as ProductQuery;
  const { q, category, brand, minPrice, maxPrice, sort, page, pageSize, includeInactive } = query;

  const where: Prisma.ProductWhereInput = {
    ...(includeInactive ? {} : { isActive: true }),
    ...(category ? { category: { slug: category } } : {}),
    ...(brand ? { brand: { equals: brand, mode: 'insensitive' } } : {}),
    ...(minPrice != null || maxPrice != null
      ? { price: { ...(minPrice != null ? { gte: minPrice } : {}), ...(maxPrice != null ? { lte: maxPrice } : {}) } }
      : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: 'insensitive' } },
            { description: { contains: q, mode: 'insensitive' } },
            { phoneModel: { contains: q, mode: 'insensitive' } },
            { brand: { contains: q, mode: 'insensitive' } },
          ],
        }
      : {}),
  };

  const [total, rows] = await Promise.all([
    prisma.product.count({ where }),
    prisma.product.findMany({
      where,
      include: productInclude,
      orderBy: sortMap[sort],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const body: Paginated<Product> = {
    items: rows.map(serializeProduct),
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  };
  res.json(body);
}

export async function getProductBySlug(req: Request, res: Response) {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: productInclude,
  });
  if (!product || !product.isActive) throw ApiError.notFound('Product not found');
  res.json({ product: serializeProduct(product) });
}

export async function getProductById(req: Request, res: Response) {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: productInclude,
  });
  if (!product) throw ApiError.notFound('Product not found');
  res.json({ product: serializeProduct(product) });
}

export async function createProduct(req: Request, res: Response) {
  const { images, name, ...data } = req.body;
  const product = await prisma.product.create({
    data: {
      ...data,
      name,
      slug: await uniqueSlug(name),
      images: { create: images.map((img: { url: string; alt?: string | null }, i: number) => ({ ...img, position: i })) },
    },
    include: productInclude,
  });
  res.status(201).json({ product: serializeProduct(product) });
}

export async function updateProduct(req: Request, res: Response) {
  const id = req.params.id;
  const { images, name, ...data } = req.body;

  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) throw ApiError.notFound('Product not found');

  // Replace images wholesale to keep ordering predictable.
  const product = await prisma.$transaction(async (tx) => {
    await tx.productImage.deleteMany({ where: { productId: id } });
    return tx.product.update({
      where: { id },
      data: {
        ...data,
        name,
        slug: await uniqueSlug(name, id),
        images: { create: images.map((img: { url: string; alt?: string | null }, i: number) => ({ ...img, position: i })) },
      },
      include: productInclude,
    });
  });

  res.json({ product: serializeProduct(product) });
}

export async function deleteProduct(req: Request, res: Response) {
  await prisma.product.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
