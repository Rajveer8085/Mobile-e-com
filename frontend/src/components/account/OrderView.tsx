'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { OrderStatusBadge } from './OrderStatusBadge';
import { OrderProgress } from './OrderProgress';
import { formatDate, formatPrice } from '@/lib/format';
import { useAppSelector } from '@/store/hooks';
import { selectAuthInitialized, selectIsAuthenticated } from '@/store/slices/authSlice';
import { useGetMyOrderQuery } from '@/store/api/ordersApi';

export function OrderView({ orderNumber, confirmation = false }: { orderNumber: string; confirmation?: boolean }) {
  const initialized = useAppSelector(selectAuthInitialized);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { data, isLoading, isError } = useGetMyOrderQuery(orderNumber, { skip: !initialized || !isAuthenticated });

  if (!initialized || (isAuthenticated && isLoading)) {
    return <Container><div className="py-16 text-center text-ink-muted">Loading order…</div></Container>;
  }

  if (!isAuthenticated) {
    return (
      <Container>
        <div className="mx-auto max-w-md py-20 text-center">
          <h1 className="text-2xl font-bold text-ink">Log in to view this order</h1>
          <Link href={`/login?redirect=/account/orders/${orderNumber}`} className={buttonClasses('primary', 'lg', 'mt-6')}>Log in</Link>
        </div>
      </Container>
    );
  }

  if (isError || !data) {
    return (
      <Container>
        <div className="mx-auto max-w-md py-20 text-center">
          <h1 className="text-2xl font-bold text-ink">Order not found</h1>
          <Link href="/account/orders" className={buttonClasses('outline', 'lg', 'mt-6')}>My orders</Link>
        </div>
      </Container>
    );
  }

  const order = data.order;
  const addr = order.shippingAddress;

  return (
    <Container>
      <div className="mx-auto max-w-3xl py-10">
        {confirmation && (
          <div className="mb-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">✓</div>
            <h1 className="text-2xl font-bold text-ink">Thank you for your order!</h1>
            <p className="mt-1 text-ink-soft">We&apos;ve received your order and will pack it shortly.</p>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-lg font-semibold text-ink">Order {order.orderNumber}</h2>
              <p className="text-sm text-ink-muted">Placed on {formatDate(order.createdAt)}</p>
            </div>
            <OrderStatusBadge status={order.status} />
          </div>

          <div className="py-5">
            <OrderProgress status={order.status} />
          </div>

          <ul className="divide-y divide-slate-100">
            {order.items.map((item) => (
              <li key={item.id} className="flex gap-4 py-4">
                <Link href={`/products/${item.slug}`} className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-50">
                  {item.imageUrl && <Image src={item.imageUrl} alt={item.name} fill sizes="64px" className="object-cover" />}
                </Link>
                <div className="flex flex-1 justify-between gap-3">
                  <div>
                    <Link href={`/products/${item.slug}`} className="text-sm font-medium text-ink hover:text-brand-700">{item.name}</Link>
                    <p className="text-sm text-ink-muted">Qty {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold text-ink">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="grid gap-6 border-t border-slate-200 pt-5 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-ink">Shipping to</h3>
              <address className="mt-2 text-sm not-italic leading-relaxed text-ink-soft">
                {addr.fullName}<br />
                {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}<br />
                {addr.city}, {addr.state} {addr.postalCode}<br />
                {addr.country}<br />
                {addr.phone}
              </address>
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-ink-muted">Subtotal</dt><dd className="font-medium">{formatPrice(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">Shipping</dt><dd className="font-medium">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-muted">Payment</dt><dd className="font-medium">Cash on delivery</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-2"><dt className="font-semibold text-ink">Total</dt><dd className="text-base font-bold text-ink">{formatPrice(order.total)}</dd></div>
            </dl>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <Link href="/products" className={buttonClasses('outline', 'md')}>Continue shopping</Link>
          <Link href="/account/orders" className={buttonClasses('ghost', 'md')}>View all orders</Link>
        </div>
      </div>
    </Container>
  );
}
