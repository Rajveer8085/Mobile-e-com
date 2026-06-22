import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Price } from '@/components/ui/Price';
import { Rating } from '@/components/ui/Rating';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductBuyBox } from '@/components/product/ProductBuyBox';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getProductBySlug, getProducts } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import { SITE_URL } from '@/lib/env';

export const revalidate = 120;

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product not found' };

  const image = product.images[0]?.url;
  const description = product.description.slice(0, 160);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${slug}` },
    openGraph: {
      type: 'website',
      title: product.name,
      description,
      url: `${SITE_URL}/products/${slug}`,
      images: image ? [{ url: image, width: 900, height: 900, alt: product.name }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getProducts({ category: product.category.slug, pageSize: 5, sort: 'rating' })
    .then((r) => r.items.filter((p) => p.id !== product.id).slice(0, 4))
    .catch(() => []);

  const inStock = product.stock > 0;

  // Structured data for rich results in search.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((i) => i.url),
    sku: product.sku ?? undefined,
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    aggregateRating:
      product.numReviews > 0
        ? { '@type': 'AggregateRating', ratingValue: product.rating, reviewCount: product.numReviews }
        : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: (product.price / 100).toFixed(2),
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${SITE_URL}/products/${slug}`,
    },
  };

  const specs = [
    ['Compatible with', product.phoneModel],
    ['Brand', product.brand],
    ['Material', product.material],
    ['Colour', product.color],
    ['Category', product.category.name],
  ].filter(([, v]) => Boolean(v)) as [string, string][];

  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1 py-4 text-sm text-ink-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-ink">Covers</Link>
        <span>/</span>
        <Link href={`/categories/${product.category.slug}`} className="hover:text-ink">{product.category.name}</Link>
      </nav>

      <div className="grid gap-8 pb-12 lg:grid-cols-2 lg:gap-12">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-5">
          {product.phoneModel && (
            <span className="text-sm font-medium uppercase tracking-wide text-brand-700">{product.phoneModel}</span>
          )}
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">{product.name}</h1>
          <Rating value={product.rating} count={product.numReviews} />
          <Price price={product.price} compareAtPrice={product.compareAtPrice} size="lg" />

          <p className="flex items-center gap-2 text-sm">
            <span className={inStock ? 'text-emerald-600' : 'text-red-600'}>●</span>
            <span className="font-medium text-ink">{inStock ? 'In stock' : 'Out of stock'}</span>
            <span className="text-ink-muted">· Free delivery over {formatPrice(49900)}</span>
          </p>

          <ProductBuyBox product={product} />

          <div className="prose-sm mt-2 border-t border-slate-200 pt-5 text-ink-soft">
            <h2 className="mb-2 text-sm font-semibold text-ink">Description</h2>
            <p className="leading-relaxed">{product.description}</p>
          </div>

          {specs.length > 0 && (
            <div className="border-t border-slate-200 pt-5">
              <h2 className="mb-3 text-sm font-semibold text-ink">Specifications</h2>
              <dl className="grid grid-cols-1 gap-y-2 sm:grid-cols-2">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 sm:block">
                    <dt className="text-sm text-ink-muted">{label}</dt>
                    <dd className="text-sm font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-slate-200 py-12">
          <h2 className="mb-6 text-xl font-bold text-ink">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </Container>
  );
}
