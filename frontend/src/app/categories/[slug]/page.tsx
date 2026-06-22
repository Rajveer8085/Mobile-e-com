import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ProductQuery } from '@mobcover/shared';
import { CatalogLayout } from '@/components/product/CatalogLayout';
import { getCategories, getProducts } from '@/lib/api';

export const revalidate = 120;

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function findCategory(slug: string) {
  const categories = await getCategories().catch(() => []);
  return { categories, category: categories.find((c) => c.slug === slug) };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const { category } = await findCategory(slug);
  if (!category) return { title: 'Category' };
  return {
    title: category.name,
    description: category.description ?? `Shop ${category.name.toLowerCase()} for your phone.`,
    alternates: { canonical: `/categories/${slug}` },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const { categories, category } = await findCategory(slug);
  if (!category) notFound();

  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const sort = str(sp.sort);
  const query: ProductQuery = {
    category: slug,
    sort: (['newest', 'price_asc', 'price_desc', 'rating'].includes(sort ?? '') ? sort : 'newest') as ProductQuery['sort'],
    page: Number(str(sp.page) ?? '1') || 1,
    pageSize: 12,
  };

  const productsRes = await getProducts(query).catch(() => ({
    items: [], page: 1, pageSize: 12, total: 0, totalPages: 1,
  }));

  return (
    <CatalogLayout
      heading={category.name}
      description={category.description ?? undefined}
      products={productsRes.items}
      categories={categories}
      activeCategorySlug={slug}
      page={productsRes.page}
      totalPages={productsRes.totalPages}
      total={productsRes.total}
      searchParams={{ sort: query.sort }}
      basePath={`/categories/${slug}`}
    />
  );
}
