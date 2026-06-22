// Mirrors the backend shipping rules so the cart/checkout totals match the order.
// Keep these in sync with backend env (SHIPPING_FEE / FREE_SHIPPING_THRESHOLD).
export const SHIPPING_FEE = 4900; // paise
export const FREE_SHIPPING_THRESHOLD = 49900; // paise

export function calcShipping(subtotal: number): number {
  if (subtotal <= 0) return 0;
  if (FREE_SHIPPING_THRESHOLD > 0 && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return SHIPPING_FEE;
}
