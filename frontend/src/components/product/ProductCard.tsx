import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@mobcover/shared';
import { Price } from '@/components/ui/Price';
import { Rating } from '@/components/ui/Rating';
import { discountPercent } from '@/lib/format';
import { AddToCartButton } from './AddToCartButton';
import { WishlistButton } from './WishlistButton';

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const image = product.images[0];
  const discount = discountPercent(product.price, product.compareAtPrice);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-slate-50">
        {image ? (
          <Image
            src={image.url}
            alt={image.alt ?? product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-muted">No image</div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount !== null && (
            <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-glow">-{discount}%</span>
          )}
          {product.stock <= 0 && (
            <span className="rounded-full bg-ink/85 px-2.5 py-1 text-[11px] font-bold text-white">Sold out</span>
          )}
        </div>
      </Link>

      <WishlistButton product={product} variant="card" />

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {product.phoneModel && (
          <span className="text-[11px] font-bold uppercase tracking-wide text-brand-600">{product.phoneModel}</span>
        )}
        <h3 className="line-clamp-2 text-sm font-semibold text-ink">
          <Link href={`/products/${product.slug}`} className="hover:text-brand-700">{product.name}</Link>
        </h3>
        <Rating value={product.rating} count={product.numReviews} />
        <div className="mt-1.5">
          <Price price={product.price} compareAtPrice={product.compareAtPrice} />
        </div>
        <div className="mt-auto pt-3">
          <AddToCartButton product={product} size="sm" full />
        </div>
      </div>
    </article>
  );
}
