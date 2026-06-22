import Link from 'next/link';
import type { Category, Product } from '@mobcover/shared';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/cn';
import { ProductGrid } from './ProductGrid';
import { ProductSort } from './ProductSort';
import { Pagination } from './Pagination';

export function CatalogLayout({
  heading,
  description,
  products,
  categories,
  activeCategorySlug,
  page,
  totalPages,
  total,
  searchParams,
  basePath = '/products',
}: {
  heading: string;
  description?: string;
  products: Product[];
  categories: Category[];
  activeCategorySlug?: string;
  page: number;
  totalPages: number;
  total: number;
  searchParams: Record<string, string | undefined>;
  basePath?: string;
}) {
  return (
    <Container>
      <div className="py-8">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">{heading}</h1>
        {description && <p className="mt-2 max-w-2xl text-ink-soft">{description}</p>}
      </div>

      <div className="grid gap-8 pb-12 lg:grid-cols-[220px_1fr]">
        {/* Sidebar categories */}
        <aside className="hidden lg:block">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink-muted">Categories</h2>
          <ul className="space-y-1">
            <li>
              <Link
                href="/products"
                className={cn(
                  'block rounded-lg px-3 py-2 text-sm',
                  !activeCategorySlug ? 'bg-brand-50 font-medium text-brand-700' : 'text-ink-soft hover:bg-slate-100',
                )}
              >
                All covers
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/categories/${c.slug}`}
                  className={cn(
                    'flex items-center justify-between rounded-lg px-3 py-2 text-sm',
                    activeCategorySlug === c.slug
                      ? 'bg-brand-50 font-medium text-brand-700'
                      : 'text-ink-soft hover:bg-slate-100',
                  )}
                >
                  <span>{c.name}</span>
                  {c.productCount !== undefined && <span className="text-xs text-ink-muted">{c.productCount}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-sm text-ink-muted">{total} {total === 1 ? 'product' : 'products'}</p>
            <ProductSort />
          </div>

          {/* Mobile category chips */}
          <div className="mb-5 flex gap-2 overflow-x-auto lg:hidden">
            <Link
              href="/products"
              className={cn(
                'whitespace-nowrap rounded-full border px-3 py-1.5 text-sm',
                !activeCategorySlug ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 text-ink-soft',
              )}
            >
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.id}
                href={`/categories/${c.slug}`}
                className={cn(
                  'whitespace-nowrap rounded-full border px-3 py-1.5 text-sm',
                  activeCategorySlug === c.slug ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 text-ink-soft',
                )}
              >
                {c.name}
              </Link>
            ))}
          </div>

          <ProductGrid products={products} />
          <Pagination page={page} totalPages={totalPages} searchParams={searchParams} basePath={basePath} />
        </div>
      </div>
    </Container>
  );
}
