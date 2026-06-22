import type { Prisma } from '@prisma/client';
import type { Cart, Order, Product } from '@mobcover/shared';

/** Prisma include shapes — keep queries and serializers in sync. */
export const productInclude = {
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: { position: 'asc' } },
} satisfies Prisma.ProductInclude;

export type ProductWithRelations = Prisma.ProductGetPayload<{ include: typeof productInclude }>;

export const cartInclude = {
  items: {
    orderBy: { createdAt: 'asc' },
    include: { product: { include: productInclude } },
  },
} satisfies Prisma.CartInclude;

export type CartWithRelations = Prisma.CartGetPayload<{ include: typeof cartInclude }>;

export const orderInclude = {
  items: true,
} satisfies Prisma.OrderInclude;

export type OrderWithRelations = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;

export function serializeProduct(p: ProductWithRelations): Product {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    stock: p.stock,
    sku: p.sku,
    brand: p.brand,
    phoneModel: p.phoneModel,
    material: p.material,
    color: p.color,
    rating: p.rating,
    numReviews: p.numReviews,
    isActive: p.isActive,
    category: p.category,
    images: p.images.map((img) => ({
      id: img.id,
      url: img.url,
      alt: img.alt,
      position: img.position,
    })),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export function serializeCart(cart: CartWithRelations): Cart {
  const items = cart.items.map((item) => ({
    id: item.id,
    product: serializeProduct(item.product),
    quantity: item.quantity,
  }));
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  return { id: cart.id, items, subtotal, itemCount };
}

export function serializeOrder(o: OrderWithRelations): Order {
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    status: o.status,
    paymentMethod: o.paymentMethod,
    paymentStatus: o.paymentStatus,
    subtotal: o.subtotal,
    shipping: o.shipping,
    total: o.total,
    shippingAddress: o.shippingAddress as unknown as Order['shippingAddress'],
    items: o.items.map((it) => ({
      id: it.id,
      productId: it.productId,
      name: it.name,
      slug: it.slug,
      imageUrl: it.imageUrl,
      price: it.price,
      quantity: it.quantity,
    })),
    createdAt: o.createdAt.toISOString(),
    updatedAt: o.updatedAt.toISOString(),
  };
}
