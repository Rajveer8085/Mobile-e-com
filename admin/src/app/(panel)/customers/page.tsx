'use client';

import { useState } from 'react';
import { Card } from '@/components/ui';
import { cn } from '@/lib/cn';
import { formatDate } from '@/lib/format';
import { useGetCustomersQuery } from '@/store/api/adminApi';

export default function CustomersPage() {
  const { data, isLoading } = useGetCustomersQuery();
  const [q, setQ] = useState('');

  const all = data?.items ?? [];
  const customers = q
    ? all.filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(q.toLowerCase()))
    : all;
  const verified = all.filter((c) => c.emailVerified).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Customers</h1>
          <p className="mt-1 text-sm text-ink-muted">{all.length} total · {verified} verified</p>
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name or email…"
          className="h-10 w-full max-w-xs rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-500"
        />
      </div>

      <Card className="mt-5 overflow-x-auto">
        {isLoading ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">Loading…</p>
        ) : customers.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">No customers found.</p>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Email status</th>
                <th className="px-5 py-3 font-medium">Orders</th>
                <th className="px-5 py-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                        {c.name.charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <p className="font-medium text-ink">{c.name}</p>
                        <p className="text-xs text-ink-muted">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span className={cn('rounded-full px-2.5 py-1 text-xs font-semibold', c.emailVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700')}>
                      {c.emailVerified ? 'Verified' : 'Unverified'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-ink">{c.orderCount}</td>
                  <td className="px-5 py-3 text-ink-muted">{formatDate(c.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
