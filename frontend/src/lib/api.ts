import type { Category, Paginated, Product, ProductQuery } from '@mobcover/shared';
import { SERVER_API_URL } from './env';

/**
 * Server-side data access for SSR/ISR. These run on the server (React Server
 * Components), so the HTML arrives fully rendered — great for LCP and SEO.
 * Revalidation keeps pages fast (cached) while staying reasonably fresh.
 */

const REVALIDATE = 60; // seconds

type FetchOpts = { revalidate?: number; tags?: string[] };

async function apiGet<T>(path: string, opts: FetchOpts = {}): Promise<T> {
  const res = await fetch(`${SERVER_API_URL}${path}`, {
    next: { revalidate: opts.revalidate ?? REVALIDATE, tags: opts.tags },
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`API ${path} failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

function toQueryString(query: ProductQuery): string {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      params.set(key, String(value));
    }
  });
  const str = params.toString();
  return str ? `?${str}` : '';
}

export async function getProducts(query: ProductQuery = {}): Promise<Paginated<Product>> {
  return apiGet<Paginated<Product>>(`/products${toQueryString(query)}`, { tags: ['products'] });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const { product } = await apiGet<{ product: Product }>(`/products/slug/${slug}`, {
      tags: [`product:${slug}`],
    });
    return product;
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  const { items } = await apiGet<{ items: Category[] }>('/categories', { tags: ['categories'] });
  return items;
}
