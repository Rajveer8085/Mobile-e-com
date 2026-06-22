'use client';

import { useState } from 'react';
import type { Product } from '@mobcover/shared';
import { Button } from '@/components/ui/Button';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';

export function AddToCartButton({
  product,
  quantity = 1,
  size = 'md',
  full = false,
}: {
  product: Product;
  quantity?: number;
  size?: 'sm' | 'md' | 'lg';
  full?: boolean;
}) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock <= 0;

  function handleClick() {
    dispatch(addToCart({ product, quantity }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Button
      type="button"
      size={size}
      onClick={handleClick}
      disabled={outOfStock}
      className={full ? 'w-full' : ''}
      aria-label={`Add ${product.name} to cart`}
    >
      {outOfStock ? 'Out of stock' : added ? 'Added ✓' : 'Add to cart'}
    </Button>
  );
}
