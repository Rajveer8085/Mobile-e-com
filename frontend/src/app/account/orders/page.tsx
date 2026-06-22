'use client';

import Link from 'next/link';
import Image from 'next/image';
import { AccountShell } from '@/components/account/AccountShell';
import { OrderStatusBadge } from '@/components/account/OrderStatusBadge';
import { buttonClasses } from '@/components/ui/Button';
import { formatDate, formatPrice } from '@/lib/format';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/slices/authSlice';
import { useGetMyOrdersQuery } from '@/store/api/ordersApi';

export default function OrdersPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { data, isLoading } = useGetMyOrdersQuery(undefined, { skip: !isAuthenticated });
  const orders = data?.items ?? [];

  return (
    <AccountShell title="My orders">
      {isLoading ? (
        <div className="py-16 text-center text-ink-muted">Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-ink-muted">You haven&apos;t placed any orders yet.</p>
          <Link href="/products" className={buttonClasses('primary', 'md', 'mt-4')}>Start shopping</Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/account/orders/${order.orderNumber}`}
                className="block rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">{order.orderNumber}</p>
                    <p className="text-sm text-ink-muted">{formatDate(order.createdAt)} · {order.items.length} item(s)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-ink">{formatPrice(order.total)}</span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  {order.items.slice(0, 5).map((item) => (
                    <div key={item.id} className="relative h-12 w-12 overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                      {item.imageUrl && <Image src={item.imageUrl} alt={item.name} fill sizes="48px" className="object-cover" />}
                    </div>
                  ))}
                  {order.items.length > 5 && (
                    <span className="text-sm text-ink-muted">+{order.items.length - 5} more</span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </AccountShell>
  );
}
