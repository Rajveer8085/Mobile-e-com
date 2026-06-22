import type { Request, Response } from 'express';
import { prisma } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';
import { cartInclude, serializeCart } from '../../utils/serializers';

async function getOrCreateCart(userId: string) {
  const existing = await prisma.cart.findUnique({ where: { userId }, include: cartInclude });
  if (existing) return existing;
  return prisma.cart.create({ data: { userId }, include: cartInclude });
}

export async function getCart(req: Request, res: Response) {
  const cart = await getOrCreateCart(req.user!.sub);
  res.json({ cart: serializeCart(cart) });
}

export async function addItem(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { productId, quantity } = req.body;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.isActive) throw ApiError.notFound('Product not found');

  const cart = await getOrCreateCart(userId);
  const current = cart.items.find((i) => i.productId === productId);
  const nextQty = (current?.quantity ?? 0) + quantity;
  if (nextQty > product.stock) throw ApiError.badRequest(`Only ${product.stock} in stock`);

  await prisma.cartItem.upsert({
    where: { cartId_productId: { cartId: cart.id, productId } },
    create: { cartId: cart.id, productId, quantity },
    update: { quantity: nextQty },
  });

  const updated = await prisma.cart.findUniqueOrThrow({ where: { id: cart.id }, include: cartInclude });
  res.status(201).json({ cart: serializeCart(updated) });
}

export async function updateItem(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { productId } = req.params;
  const { quantity } = req.body;

  const cart = await getOrCreateCart(userId);
  const item = cart.items.find((i) => i.productId === productId);
  if (!item) throw ApiError.notFound('Item not in cart');

  if (quantity === 0) {
    await prisma.cartItem.delete({ where: { id: item.id } });
  } else {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (product && quantity > product.stock) throw ApiError.badRequest(`Only ${product.stock} in stock`);
    await prisma.cartItem.update({ where: { id: item.id }, data: { quantity } });
  }

  const updated = await prisma.cart.findUniqueOrThrow({ where: { id: cart.id }, include: cartInclude });
  res.json({ cart: serializeCart(updated) });
}

export async function removeItem(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { productId } = req.params;
  const cart = await getOrCreateCart(userId);
  await prisma.cartItem.deleteMany({ where: { cartId: cart.id, productId } });
  const updated = await prisma.cart.findUniqueOrThrow({ where: { id: cart.id }, include: cartInclude });
  res.json({ cart: serializeCart(updated) });
}

/** Replaces the entire cart with the provided items (used to sync a guest cart on login/checkout). */
export async function replaceCart(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { items } = req.body as { items: { productId: string; quantity: number }[] };
  const cart = await getOrCreateCart(userId);

  // Only keep items for products that still exist and are active.
  const productIds = items.map((i) => i.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, isActive: true },
    select: { id: true, stock: true },
  });
  const stockById = new Map(products.map((p) => [p.id, p.stock]));

  await prisma.$transaction(async (tx) => {
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    const valid = items
      .filter((i) => stockById.has(i.productId))
      .map((i) => ({
        cartId: cart.id,
        productId: i.productId,
        quantity: Math.min(i.quantity, stockById.get(i.productId)!),
      }))
      .filter((i) => i.quantity > 0);
    if (valid.length) await tx.cartItem.createMany({ data: valid });
  });

  const updated = await prisma.cart.findUniqueOrThrow({ where: { id: cart.id }, include: cartInclude });
  res.json({ cart: serializeCart(updated) });
}

export async function clearCart(req: Request, res: Response) {
  const cart = await getOrCreateCart(req.user!.sub);
  await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  res.json({ cart: serializeCart({ ...cart, items: [] }) });
}
