'use client';

import Link from 'next/link';
import { AccountShell } from '@/components/account/AccountShell';
import { OrderStatusBadge } from '@/components/account/OrderStatusBadge';
import { buttonClasses } from '@/components/ui/Button';
import { formatDate, formatPrice } from '@/lib/format';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/slices/authSlice';
import { useGetMyOrdersQuery } from '@/store/api/ordersApi';

export default function AccountDashboardPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { data } = useGetMyOrdersQuery(undefined, { skip: !isAuthenticated });
  const orders = data?.items ?? [];

  const totalOrders = orders.length;
  const active = orders.filter((o) => ['PENDING', 'CONFIRMED', 'SHIPPED'].includes(o.status)).length;
  const spent = orders.filter((o) => o.status !== 'CANCELLED').reduce((s, o) => s + o.total, 0);
  const recent = orders.slice(0, 3);

  const stats = [
    { label: 'Total orders', value: totalOrders, icon: '📦' },
    { label: 'In progress', value: active, icon: '🚚' },
    { label: 'Total spent', value: formatPrice(spent), icon: '💸' },
  ];

  return (
    <AccountShell title="Dashboard">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-ink-muted">{s.label}</p>
              <span className="text-xl">{s.icon}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-bold text-ink">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { href: '/account/orders', label: 'Track orders', icon: '🚚' },
          { href: '/account/addresses', label: 'Addresses', icon: '📍' },
          { href: '/wishlist', label: 'Wishlist', icon: '♥' },
          { href: '/account/profile', label: 'Edit profile', icon: '⚙️' },
        ].map((a) => (
          <Link key={a.href} href={a.href} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-brand-300 hover:bg-brand-50">
            <span className="text-xl">{a.icon}</span>
            <span className="text-sm font-semibold text-ink">{a.label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-ink">Recent orders</h2>
          <Link href="/account/orders" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="text-ink-muted">No orders yet — your covers are waiting.</p>
            <Link href="/products" className={buttonClasses('primary', 'md', 'mt-4')}>Start shopping</Link>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recent.map((o) => (
              <li key={o.id}>
                <Link href={`/account/orders/${o.orderNumber}`} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50">
                  <div>
                    <p className="font-semibold text-ink">{o.orderNumber}</p>
                    <p className="text-sm text-ink-muted">{formatDate(o.createdAt)} · {o.items.length} item(s)</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-semibold text-ink">{formatPrice(o.total)}</span>
                    <OrderStatusBadge status={o.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AccountShell>
  );
}
