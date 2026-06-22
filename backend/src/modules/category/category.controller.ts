import type { Request, Response } from 'express';
import type { Category } from '@mobcover/shared';
import { prisma } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';
import { slugify } from '../../utils/slug';

export async function listCategories(_req: Request, res: Response) {
  const categories = await prisma.category.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { products: true } } },
  });

  const data: Category[] = categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    imageUrl: c.imageUrl,
    productCount: c._count.products,
  }));
  res.json({ items: data });
}

export async function getCategory(req: Request, res: Response) {
  const category = await prisma.category.findUnique({ where: { slug: req.params.slug } });
  if (!category) throw ApiError.notFound('Category not found');
  res.json({ category });
}

export async function createCategory(req: Request, res: Response) {
  const { name, description, imageUrl } = req.body;
  const category = await prisma.category.create({
    data: { name, slug: slugify(name), description, imageUrl },
  });
  res.status(201).json({ category });
}

export async function updateCategory(req: Request, res: Response) {
  const { name, description, imageUrl } = req.body;
  const category = await prisma.category.update({
    where: { id: req.params.id },
    data: { name, slug: slugify(name), description, imageUrl },
  });
  res.json({ category });
}

export async function deleteCategory(req: Request, res: Response) {
  const count = await prisma.product.count({ where: { categoryId: req.params.id } });
  if (count > 0) {
    throw ApiError.badRequest('Cannot delete a category that still has products');
  }
  await prisma.category.delete({ where: { id: req.params.id } });
  res.status(204).send();
}
