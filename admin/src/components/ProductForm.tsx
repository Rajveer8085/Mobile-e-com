'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Category, Product, ProductInput } from '@mobcover/shared';
import { Button, Card, Field, Input, Select, Textarea } from '@/components/ui';
import { paiseToRupees, rupeesToPaise } from '@/lib/format';

interface ImageRow {
  url: string;
  alt: string;
}

export function ProductForm({
  initial,
  categories,
  submitting,
  onSubmit,
}: {
  initial?: Product;
  categories: Category[];
  submitting: boolean;
  onSubmit: (input: ProductInput) => Promise<void>;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: initial?.name ?? '',
    description: initial?.description ?? '',
    price: initial ? paiseToRupees(initial.price) : '',
    compareAtPrice: initial?.compareAtPrice ? paiseToRupees(initial.compareAtPrice) : '',
    stock: initial ? String(initial.stock) : '0',
    sku: initial?.sku ?? '',
    brand: initial?.brand ?? '',
    phoneModel: initial?.phoneModel ?? '',
    material: initial?.material ?? '',
    color: initial?.color ?? '',
    categoryId: initial?.category.id ?? categories[0]?.id ?? '',
    isActive: initial?.isActive ?? true,
  });
  const [images, setImages] = useState<ImageRow[]>(
    initial?.images.length ? initial.images.map((i) => ({ url: i.url, alt: i.alt ?? '' })) : [{ url: '', alt: '' }],
  );

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const price = rupeesToPaise(form.price);
    if (!form.name.trim()) return setError('Name is required');
    if (!form.categoryId) return setError('Please pick a category');
    if (!Number.isFinite(price) || price <= 0) return setError('Enter a valid price');

    const input: ProductInput = {
      name: form.name.trim(),
      description: form.description.trim(),
      price,
      compareAtPrice: form.compareAtPrice ? rupeesToPaise(form.compareAtPrice) : null,
      stock: Number(form.stock) || 0,
      sku: form.sku.trim() || null,
      brand: form.brand.trim() || null,
      phoneModel: form.phoneModel.trim() || null,
      material: form.material.trim() || null,
      color: form.color.trim() || null,
      categoryId: form.categoryId,
      isActive: form.isActive,
      images: images.filter((i) => i.url.trim()).map((i) => ({ url: i.url.trim(), alt: i.alt.trim() || null })),
    };

    try {
      await onSubmit(input);
    } catch (err) {
      setError((err as { data?: { message?: string } })?.data?.message ?? 'Something went wrong');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <Card className="space-y-4 p-6">
        <h2 className="font-semibold text-ink">Details</h2>
        <Field label="Name"><Input value={form.name} onChange={(e) => set('name', e.target.value)} required /></Field>
        <Field label="Description"><Textarea rows={4} value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category">
            <Select value={form.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="SKU"><Input value={form.sku} onChange={(e) => set('sku', e.target.value)} /></Field>
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="font-semibold text-ink">Pricing & stock</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Price (₹)" hint="Selling price"><Input type="number" min="0" step="1" value={form.price} onChange={(e) => set('price', e.target.value)} required /></Field>
          <Field label="Compare-at (₹)" hint="Optional, strike-through"><Input type="number" min="0" step="1" value={form.compareAtPrice} onChange={(e) => set('compareAtPrice', e.target.value)} /></Field>
          <Field label="Stock"><Input type="number" min="0" step="1" value={form.stock} onChange={(e) => set('stock', e.target.value)} /></Field>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.isActive} onChange={(e) => set('isActive', e.target.checked)} className="accent-brand-600" />
          <span className="font-medium text-ink">Active (visible in store)</span>
        </label>
      </Card>

      <Card className="space-y-4 p-6">
        <h2 className="font-semibold text-ink">Attributes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone brand"><Input value={form.brand} onChange={(e) => set('brand', e.target.value)} placeholder="Apple" /></Field>
          <Field label="Phone model"><Input value={form.phoneModel} onChange={(e) => set('phoneModel', e.target.value)} placeholder="iPhone 15 Pro" /></Field>
          <Field label="Material"><Input value={form.material} onChange={(e) => set('material', e.target.value)} placeholder="Silicone" /></Field>
          <Field label="Colour"><Input value={form.color} onChange={(e) => set('color', e.target.value)} placeholder="Midnight Black" /></Field>
        </div>
      </Card>

      <Card className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-ink">Images</h2>
          <Button type="button" variant="outline" size="sm" onClick={() => setImages((imgs) => [...imgs, { url: '', alt: '' }])}>
            Add image
          </Button>
        </div>
        {images.map((img, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <Input placeholder="Image URL" value={img.url} onChange={(e) => setImages((imgs) => imgs.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
            <Input placeholder="Alt text (SEO)" value={img.alt} onChange={(e) => setImages((imgs) => imgs.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))} />
            <Button type="button" variant="ghost" size="sm" onClick={() => setImages((imgs) => imgs.filter((_, j) => j !== i))}>Remove</Button>
          </div>
        ))}
      </Card>

      <div className="flex gap-3">
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : 'Save product'}</Button>
        <Button type="button" variant="outline" onClick={() => router.push('/products')}>Cancel</Button>
      </div>
    </form>
  );
}
