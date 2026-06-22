'use client';

import { useState } from 'react';
import type { OrderStatus } from '@mobcover/shared';
import { Card, Select } from '@/components/ui';
import { OrderStatusPill } from '@/components/OrderStatusPill';
import { formatDate, formatPrice } from '@/lib/format';
import { useGetOrdersQuery, useUpdateOrderStatusMutation } from '@/store/api/adminApi';

const STATUSES: OrderStatus[] = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export default function OrdersPage() {
  const [filter, setFilter] = useState<OrderStatus | ''>('');
  const { data, isLoading } = useGetOrdersQuery({ status: filter || undefined });
  const [updateStatus] = useUpdateOrderStatusMutation();

  const orders = data?.items ?? [];

  async function onStatusChange(id: string, status: OrderStatus) {
    try {
      await updateStatus({ id, status }).unwrap();
    } catch (err) {
      alert((err as { data?: { message?: string } })?.data?.message ?? 'Failed to update');
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Orders</h1>
          <p className="mt-1 text-sm text-ink-muted">{data?.total ?? 0} orders</p>
        </div>
        <Select value={filter} onChange={(e) => setFilter(e.target.value as OrderStatus | '')} className="w-48">
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
        </Select>
      </div>

      <Card className="mt-5 overflow-x-auto">
        {isLoading ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">Loading…</p>
        ) : orders.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">No orders found.</p>
        ) : (
          <table className="w-full min-w-[720px] text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Items</th>
                <th className="px-5 py-3 font-medium">Total</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-3 font-medium text-ink">{o.orderNumber}</td>
                  <td className="px-5 py-3 text-ink-soft">{o.shippingAddress.fullName}</td>
                  <td className="px-5 py-3 text-ink-muted">{formatDate(o.createdAt)}</td>
                  <td className="px-5 py-3 text-ink">{o.items.reduce((n, i) => n + i.quantity, 0)}</td>
                  <td className="px-5 py-3 text-ink">{formatPrice(o.total)}</td>
                  <td className="px-5 py-3"><OrderStatusPill status={o.status} /></td>
                  <td className="px-5 py-3">
                    <Select value={o.status} onChange={(e) => onStatusChange(o.id, e.target.value as OrderStatus)} className="w-36">
                      {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
