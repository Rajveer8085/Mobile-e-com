'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import type { ProductInput } from '@mobcover/shared';
import { ProductForm } from '@/components/ProductForm';
import { useGetCategoriesQuery, useGetProductQuery, useUpdateProductMutation } from '@/store/api/adminApi';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: categories } = useGetCategoriesQuery();
  const { data, isLoading, isError } = useGetProductQuery(id);
  const [updateProduct, { isLoading: saving }] = useUpdateProductMutation();

  async function onSubmit(input: ProductInput) {
    await updateProduct({ id, body: input }).unwrap();
    router.push('/products');
  }

  if (isLoading) return <p className="text-sm text-ink-muted">Loading product…</p>;
  if (isError || !data) return <p className="text-sm text-red-600">Product not found.</p>;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-ink">Edit product</h1>
      <ProductForm initial={data.product} categories={categories?.items ?? []} submitting={saving} onSubmit={onSubmit} />
    </div>
  );
}
