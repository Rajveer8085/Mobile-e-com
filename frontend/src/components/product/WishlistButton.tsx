'use client';

import type { Product } from '@mobcover/shared';
import { cn } from '@/lib/cn';
import { useMounted } from '@/lib/useMounted';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectWishlist, toggleWishlist } from '@/store/slices/wishlistSlice';

export function WishlistButton({ product, variant = 'icon' }: { product: Product; variant?: 'icon' | 'card' }) {
  const dispatch = useAppDispatch();
  const mounted = useMounted();
  const items = useAppSelector(selectWishlist);
  const active = mounted && items.some((p) => p.id === product.id);

  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  if (variant === 'card') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={active}
        className={cn(
          'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-soft backdrop-blur transition hover:bg-white',
          active ? 'text-red-500' : 'text-ink',
        )}
      >
        <Heart filled={active} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
      aria-pressed={active}
      className={cn(
        'flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-xl border transition',
        active ? 'border-red-200 bg-red-50 text-red-500' : 'border-slate-300 bg-white text-ink hover:border-brand-400 hover:text-brand-700',
      )}
    >
      <Heart filled={active} />
    </button>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s-7.5-4.6-10-9.3C.7 9 1.6 5.6 4.6 4.6 6.8 3.9 9 5 12 8c3-3 5.2-4.1 7.4-3.4 3 1 3.9 4.4 2.6 7.1C19.5 16.4 12 21 12 21z" strokeLinejoin="round" />
    </svg>
  );
}
