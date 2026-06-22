'use client';

import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useMounted } from '@/lib/useMounted';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearWishlist, selectWishlist } from '@/store/slices/wishlistSlice';

export default function WishlistPage() {
  const dispatch = useAppDispatch();
  const mounted = useMounted();
  const items = useAppSelector(selectWishlist);

  if (!mounted) {
    return <Container><div className="py-16 text-center text-ink-muted">Loading…</div></Container>;
  }

  return (
    <Container>
      <div className="flex flex-wrap items-center justify-between gap-3 py-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Your wishlist</h1>
          <p className="mt-1 text-sm text-ink-muted">{items.length} saved {items.length === 1 ? 'item' : 'items'}</p>
        </div>
        {items.length > 0 && (
          <button onClick={() => dispatch(clearWishlist())} className="text-sm font-medium text-ink-muted hover:text-red-600">Clear all</button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mx-auto max-w-md py-16 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">♥</div>
          <h2 className="font-display text-xl font-bold text-ink">No saved items yet</h2>
          <p className="mt-2 text-ink-muted">Tap the heart on any product to save it here for later.</p>
          <Link href="/products" className={buttonClasses('primary', 'lg', 'mt-6')}>Browse covers</Link>
        </div>
      ) : (
        <div className="pb-16">
          <ProductGrid products={items} />
        </div>
      )}
    </Container>
  );
}
