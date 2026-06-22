import type { Request, Response } from 'express';
import type { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { generateOrderNumber } from '../../utils/slug';
import { cartInclude, orderInclude, serializeOrder } from '../../utils/serializers';

function calcShipping(subtotal: number): number {
  if (env.FREE_SHIPPING_THRESHOLD > 0 && subtotal >= env.FREE_SHIPPING_THRESHOLD) return 0;
  return env.SHIPPING_FEE;
}

export async function checkout(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { shippingAddress, paymentMethod } = req.body;

  const cart = await prisma.cart.findUnique({ where: { userId }, include: cartInclude });
  if (!cart || cart.items.length === 0) throw ApiError.badRequest('Your cart is empty');

  // Validate stock up-front for a clear error before opening the transaction.
  for (const item of cart.items) {
    if (item.quantity > item.product.stock) {
      throw ApiError.badRequest(`"${item.product.name}" only has ${item.product.stock} left in stock`);
    }
  }

  const subtotal = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const shipping = calcShipping(subtotal);
  const total = subtotal + shipping;

  const order = await prisma.$transaction(async (tx) => {
    // Decrement stock with a guard so two concurrent checkouts can't oversell.
    for (const item of cart.items) {
      const updated = await tx.product.updateMany({
        where: { id: item.productId, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });
      if (updated.count === 0) {
        throw ApiError.badRequest(`"${item.product.name}" went out of stock`);
      }
    }

    const created = await tx.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId,
        status: 'PENDING',
        paymentMethod,
        paymentStatus: 'PENDING',
        subtotal,
        shipping,
        total,
        shippingAddress: shippingAddress as Prisma.InputJsonValue,
        items: {
          create: cart.items.map((i) => ({
            productId: i.productId,
            name: i.product.name,
            slug: i.product.slug,
            imageUrl: i.product.images[0]?.url ?? null,
            price: i.product.price,
            quantity: i.quantity,
          })),
        },
      },
      include: orderInclude,
    });

    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    return created;
  });

  res.status(201).json({ order: serializeOrder(order) });
}

export async function listMyOrders(req: Request, res: Response) {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.sub },
    include: orderInclude,
    orderBy: { createdAt: 'desc' },
  });
  res.json({ items: orders.map(serializeOrder) });
}

export async function getMyOrder(req: Request, res: Response) {
  const order = await prisma.order.findFirst({
    where: { orderNumber: req.params.orderNumber, userId: req.user!.sub },
    include: orderInclude,
  });
  if (!order) throw ApiError.notFound('Order not found');
  res.json({ order: serializeOrder(order) });
}

/* ------------------------------- Admin ------------------------------- */

export async function adminListOrders(req: Request, res: Response) {
  const { status, page, pageSize } = req.query as unknown as {
    status?: Prisma.OrderWhereInput['status'];
    page: number;
    pageSize: number;
  };
  const where: Prisma.OrderWhereInput = status ? { status } : {};

  const [total, orders] = await Promise.all([
    prisma.order.count({ where }),
    prisma.order.findMany({
      where,
      include: orderInclude,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  res.json({
    items: orders.map(serializeOrder),
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  });
}

export async function adminUpdateOrderStatus(req: Request, res: Response) {
  const { status } = req.body;
  const paymentStatus = status === 'DELIVERED' ? 'PAID' : undefined; // COD is paid on delivery
  const order = await prisma.order.update({
    where: { id: req.params.id },
    data: { status, ...(paymentStatus ? { paymentStatus } : {}) },
    include: orderInclude,
  });
  res.json({ order: serializeOrder(order) });
}
