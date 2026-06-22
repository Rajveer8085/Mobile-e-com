'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@mobcover/shared';
import { Button } from '@/components/ui/Button';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { WishlistButton } from '@/components/product/WishlistButton';

export function ProductBuyBox({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock <= 0;
  const max = Math.max(1, product.stock);

  function add() {
    dispatch(addToCart({ product, quantity: qty }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function buyNow() {
    dispatch(addToCart({ product, quantity: qty }));
    router.push('/checkout');
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-ink">Quantity</span>
        <div className="inline-flex items-center rounded-xl border border-slate-300">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={outOfStock || qty <= 1} className="h-10 w-10 text-lg disabled:opacity-40" aria-label="Decrease quantity">−</button>
          <span className="w-10 text-center text-sm font-medium">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(max, q + 1))} disabled={outOfStock || qty >= max} className="h-10 w-10 text-lg disabled:opacity-40" aria-label="Increase quantity">+</button>
        </div>
        {!outOfStock && product.stock <= 10 && <span className="text-sm text-accent-600">Only {product.stock} left</span>}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="button" variant="primary" size="lg" onClick={buyNow} disabled={outOfStock} className="flex-1">
          {outOfStock ? 'Out of stock' : 'Buy now'}
        </Button>
        <Button type="button" variant="outline" size="lg" onClick={add} disabled={outOfStock} className="flex-1">
          {added ? 'Added ✓' : 'Add to cart'}
        </Button>
        <WishlistButton product={product} variant="icon" />
      </div>
    </div>
  );
}
