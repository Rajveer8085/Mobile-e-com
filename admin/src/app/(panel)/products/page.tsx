'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Button, Card } from '@/components/ui';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import { useDeleteProductMutation, useGetProductsQuery } from '@/store/api/adminApi';

export default function ProductsPage() {
  const [q, setQ] = useState('');
  const { data, isLoading } = useGetProductsQuery({ q: q || undefined });
  const [deleteProduct] = useDeleteProductMutation();

  const products = data?.items ?? [];

  async function onDelete(id: string, name: string) {
    if (!confirm(`Delete “${name}”? This cannot be undone.`)) return;
    try {
      await deleteProduct(id).unwrap();
    } catch (err) {
      alert((err as { data?: { message?: string } })?.data?.message ?? 'Failed to delete');
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">Products</h1>
          <p className="mt-1 text-sm text-ink-muted">{data?.total ?? 0} products</p>
        </div>
        <Link href="/products/new"><Button>+ New product</Button></Link>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products…"
        className="mt-5 h-10 w-full max-w-sm rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-brand-500"
      />

      <Card className="mt-5 overflow-hidden">
        {isLoading ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">Loading…</p>
        ) : products.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-ink-muted">No products found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Stock</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                        {p.images[0] && <Image src={p.images[0].url} alt={p.name} fill sizes="40px" className="object-cover" />}
                      </div>
                      <div>
                        <p className="font-medium text-ink">{p.name}</p>
                        <p className="text-xs text-ink-muted">{p.phoneModel ?? p.category.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-ink">{formatPrice(p.price)}</td>
                  <td className={cn('px-5 py-3', p.stock <= 0 ? 'text-red-600' : 'text-ink')}>{p.stock}</td>
                  <td className="px-5 py-3">
                    <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', p.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink-muted')}>
                      {p.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link href={`/products/${p.id}`} className="text-sm font-medium text-brand-700 hover:underline">Edit</Link>
                    <button onClick={() => onDelete(p.id, p.name)} className="ml-4 text-sm font-medium text-red-600 hover:underline">Delete</button>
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
