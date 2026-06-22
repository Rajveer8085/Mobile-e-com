'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button, buttonClasses } from '@/components/ui/Button';
import { formatPrice } from '@/lib/format';
import { calcShipping, FREE_SHIPPING_THRESHOLD } from '@/lib/shipping';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useMounted } from '@/lib/useMounted';
import { removeFromCart, selectCartItems, selectCartSubtotal, setQuantity } from '@/store/slices/cartSlice';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const mounted = useMounted();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const shipping = calcShipping(subtotal);
  const total = subtotal + shipping;
  const remainingForFree = FREE_SHIPPING_THRESHOLD - subtotal;

  if (!mounted) {
    return <Container><div className="py-16 text-center text-ink-muted">Loading cart…</div></Container>;
  }

  if (items.length === 0) {
    return (
      <Container>
        <div className="mx-auto max-w-md py-20 text-center">
          <h1 className="text-2xl font-bold text-ink">Your cart is empty</h1>
          <p className="mt-2 text-ink-muted">Find the perfect cover for your phone.</p>
          <Link href="/products" className={buttonClasses('primary', 'lg', 'mt-6')}>Start shopping</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <h1 className="py-8 text-2xl font-bold text-ink sm:text-3xl">Your cart</h1>

      <div className="grid gap-8 pb-16 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {items.map(({ product, quantity }) => {
            const image = product.images[0];
            return (
              <li key={product.id} className="flex gap-4 p-4">
                <Link href={`/products/${product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-50">
                  {image && <Image src={image.url} alt={image.alt ?? product.name} fill sizes="96px" className="object-cover" />}
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/products/${product.slug}`} className="text-sm font-medium text-ink hover:text-brand-700">
                        {product.name}
                      </Link>
                      {product.phoneModel && <p className="text-xs text-ink-muted">{product.phoneModel}</p>}
                    </div>
                    <p className="text-sm font-semibold text-ink">{formatPrice(product.price * quantity)}</p>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-lg border border-slate-300">
                      <button
                        type="button"
                        onClick={() => dispatch(setQuantity({ productId: product.id, quantity: quantity - 1 }))}
                        className="h-8 w-8 text-lg"
                        aria-label="Decrease quantity"
                      >−</button>
                      <span className="w-8 text-center text-sm">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => dispatch(setQuantity({ productId: product.id, quantity: quantity + 1 }))}
                        disabled={quantity >= product.stock}
                        className="h-8 w-8 text-lg disabled:opacity-40"
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(product.id))}
                      className="text-sm text-ink-muted hover:text-red-600"
                    >Remove</button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-ink">Order summary</h2>
          {remainingForFree > 0 && (
            <p className="mt-3 rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-700">
              Add {formatPrice(remainingForFree)} more for free shipping.
            </p>
          )}
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatPrice(subtotal)} />
            <Row label="Shipping" value={shipping === 0 ? 'Free' : formatPrice(shipping)} />
            <div className="border-t border-slate-200 pt-3">
              <Row label="Total" value={formatPrice(total)} bold />
            </div>
          </dl>
          <Link href="/checkout" className={buttonClasses('primary', 'lg', 'mt-6 w-full')}>
            Proceed to checkout
          </Link>
          <Link href="/products" className="mt-3 block text-center text-sm text-ink-muted hover:text-ink">
            Continue shopping
          </Link>
        </aside>
      </div>
    </Container>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <dt className={bold ? 'font-semibold text-ink' : 'text-ink-muted'}>{label}</dt>
      <dd className={bold ? 'text-base font-bold text-ink' : 'font-medium text-ink'}>{value}</dd>
    </div>
  );
}
