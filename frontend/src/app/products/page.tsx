import type { Metadata } from 'next';
import type { ProductQuery } from '@mobcover/shared';
import { CatalogLayout } from '@/components/product/CatalogLayout';
import { getCategories, getProducts } from '@/lib/api';

export const revalidate = 120;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams;
  const q = typeof sp.q === 'string' ? sp.q : undefined;
  const title = q ? `Search: ${q}` : 'All mobile covers';
  return {
    title,
    description: 'Browse premium mobile covers and cases for iPhone and Samsung. Filter by category, brand and price.',
    alternates: { canonical: '/products' },
  };
}

function parseQuery(sp: Record<string, string | string[] | undefined>): ProductQuery {
  const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const num = (v: string | string[] | undefined) => {
    const s = str(v);
    return s !== undefined && s !== '' ? Number(s) : undefined;
  };
  const sort = str(sp.sort);
  return {
    q: str(sp.q),
    category: str(sp.category),
    brand: str(sp.brand),
    minPrice: num(sp.minPrice),
    maxPrice: num(sp.maxPrice),
    sort: (['newest', 'price_asc', 'price_desc', 'rating'].includes(sort ?? '') ? sort : 'newest') as ProductQuery['sort'],
    page: num(sp.page) ?? 1,
    pageSize: 12,
  };
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const query = parseQuery(sp);

  const [productsRes, categories] = await Promise.all([
    getProducts(query).catch(() => ({ items: [], page: 1, pageSize: 12, total: 0, totalPages: 1 })),
    getCategories().catch(() => []),
  ]);

  const flatParams: Record<string, string | undefined> = {
    q: query.q,
    sort: query.sort,
    minPrice: query.minPrice?.toString(),
    maxPrice: query.maxPrice?.toString(),
  };

  return (
    <CatalogLayout
      heading={query.q ? `Results for “${query.q}”` : 'All mobile covers'}
      description={query.q ? undefined : 'Protection for every phone — clear, silicone, leather, rugged and wallet cases.'}
      products={productsRes.items}
      categories={categories}
      page={productsRes.page}
      totalPages={productsRes.totalPages}
      total={productsRes.total}
      searchParams={flatParams}
    />
  );
}
