'use client';

import { useRouter } from 'next/navigation';
import type { ProductInput } from '@mobcover/shared';
import { ProductForm } from '@/components/ProductForm';
import { useCreateProductMutation, useGetCategoriesQuery } from '@/store/api/adminApi';

export default function NewProductPage() {
  const router = useRouter();
  const { data: categories } = useGetCategoriesQuery();
  const [createProduct, { isLoading }] = useCreateProductMutation();

  async function onSubmit(input: ProductInput) {
    await createProduct(input).unwrap();
    router.push('/products');
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-ink">New product</h1>
      <ProductForm categories={categories?.items ?? []} submitting={isLoading} onSubmit={onSubmit} />
    </div>
  );
}
