'use client';

import Link from 'next/link';
import type { OrderStatus } from '@mobcover/shared';
import { Card } from '@/components/ui';
import { OrderStatusPill } from '@/components/OrderStatusPill';
import { cn } from '@/lib/cn';
import { formatDate, formatPrice } from '@/lib/format';
import { useGetOrdersQuery, useGetProductsQuery } from '@/store/api/adminApi';

const STATUS_META: { key: OrderStatus; label: string; color: string }[] = [
  { key: 'PENDING', label: 'Pending', color: 'bg-amber-400' },
  { key: 'CONFIRMED', label: 'Confirmed', color: 'bg-blue-400' },
  { key: 'SHIPPED', label: 'Shipped', color: 'bg-indigo-400' },
  { key: 'DELIVERED', label: 'Delivered', color: 'bg-emerald-400' },
  { key: 'CANCELLED', label: 'Cancelled', color: 'bg-red-400' },
];

export default function DashboardPage() {
  const { data: products } = useGetProductsQuery();
  const { data: orders } = useGetOrdersQuery();

  const orderItems = orders?.items ?? [];
  const revenue = orderItems.filter((o) => o.status !== 'CANCELLED').reduce((s, o) => s + o.total, 0);
  const pending = orderItems.filter((o) => o.status === 'PENDING').length;
  const lowStock = (products?.items ?? []).filter((p) => p.stock <= 10).length;

  const stats = [
    { label: 'Products', value: products?.total ?? 0, icon: '📦', chip: 'bg-brand-50 text-brand-600' },
    { label: 'Orders', value: orders?.total ?? 0, icon: '🧾', chip: 'bg-emerald-50 text-emerald-600' },
    { label: 'Pending', value: pending, icon: '⏳', chip: 'bg-amber-50 text-amber-600' },
    { label: 'Revenue', value: formatPrice(revenue), icon: '💸', chip: 'bg-blue-50 text-blue-600' },
  ];

  const statusCounts = STATUS_META.map((s) => ({ ...s, count: orderItems.filter((o) => o.status === s.key).length }));
  const maxCount = Math.max(1, ...statusCounts.map((s) => s.count));

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-ink-muted">Overview of your store{lowStock > 0 ? ` · ${lowStock} product(s) low on stock` : ''}.</p>

      {/* Stat cards */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-sm text-ink-muted">{s.label}</p>
              <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg text-base', s.chip)}>{s.icon}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold text-ink">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Recent orders */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold text-ink">Recent orders</h2>
            <Link href="/orders" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>
          </div>
          {orderItems.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-ink-muted">No orders yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-ink-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">Order</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orderItems.slice(0, 6).map((o) => (
                  <tr key={o.id}>
                    <td className="px-5 py-3 font-medium text-ink">{o.orderNumber}</td>
                    <td className="px-5 py-3 text-ink-muted">{formatDate(o.createdAt)}</td>
                    <td className="px-5 py-3 text-ink">{formatPrice(o.total)}</td>
                    <td className="px-5 py-3"><OrderStatusPill status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>

        {/* Orders by status */}
        <Card className="p-5">
          <h2 className="font-semibold text-ink">Orders by status</h2>
          <div className="mt-4 space-y-3">
            {statusCounts.map((s) => (
              <div key={s.key}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-ink-soft">{s.label}</span>
                  <span className="font-semibold text-ink">{s.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className={cn('h-full rounded-full', s.color)} style={{ width: `${(s.count / maxCount) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
