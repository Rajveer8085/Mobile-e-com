'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Address, SavedAddress } from '@mobcover/shared';
import { Container } from '@/components/ui/Container';
import { Button, buttonClasses } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';
import { formatPrice } from '@/lib/format';
import { calcShipping } from '@/lib/shipping';
import { useMounted } from '@/lib/useMounted';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearCart, selectCartItems, selectCartSubtotal } from '@/store/slices/cartSlice';
import { selectAuthInitialized, selectIsAuthenticated } from '@/store/slices/authSlice';
import { useCheckoutMutation, useReplaceCartMutation } from '@/store/api/ordersApi';
import { useCreateAddressMutation, useGetAddressesQuery } from '@/store/api/accountApi';

const emptyAddress: Address = {
  fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'India',
};

function toAddress(a: SavedAddress): Address {
  const { id: _id, isDefault: _d, ...rest } = a;
  return rest;
}

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const mounted = useMounted();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const initialized = useAppSelector(selectAuthInitialized);

  const { data: addressData } = useGetAddressesQuery(undefined, { skip: !isAuthenticated });
  const [replaceCart] = useReplaceCartMutation();
  const [checkout, { isLoading }] = useCheckoutMutation();
  const [createAddress] = useCreateAddressMutation();

  const [address, setAddress] = useState<Address>(emptyAddress);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saveAddress, setSaveAddress] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const savedAddresses = addressData?.items ?? [];
  const shipping = calcShipping(subtotal);
  const total = subtotal + shipping;

  useEffect(() => {
    if (initialized && !isAuthenticated) router.replace('/login?redirect=/checkout');
  }, [initialized, isAuthenticated, router]);

  // Preselect the default saved address once addresses load.
  useEffect(() => {
    if (savedAddresses.length > 0 && selectedId === null && !showForm) {
      const def = savedAddresses.find((a) => a.isDefault) ?? savedAddresses[0];
      setSelectedId(def.id);
      setAddress(toAddress(def));
    } else if (savedAddresses.length === 0 && addressData) {
      setShowForm(true);
    }
  }, [savedAddresses, selectedId, showForm, addressData]);

  function set<K extends keyof Address>(key: K, value: Address[K]) {
    setAddress((a) => ({ ...a, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      if (showForm && saveAddress) {
        await createAddress({ ...address, isDefault: savedAddresses.length === 0 }).unwrap().catch(() => {});
      }
      await replaceCart({ items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })) }).unwrap();
      const { order } = await checkout({ shippingAddress: address, paymentMethod: 'COD' }).unwrap();
      dispatch(clearCart());
      router.push(`/order-confirmation/${order.orderNumber}`);
    } catch (err) {
      setError((err as { data?: { message?: string } })?.data?.message ?? 'Checkout failed. Please try again.');
    }
  }

  if (!mounted || !initialized || !isAuthenticated) {
    return <Container><div className="py-16 text-center text-ink-muted">Loading…</div></Container>;
  }

  if (items.length === 0) {
    return (
      <Container>
        <div className="mx-auto max-w-md py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-ink">Nothing to check out</h1>
          <Link href="/products" className={buttonClasses('primary', 'lg', 'mt-6')}>Browse covers</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <h1 className="py-8 font-display text-2xl font-bold text-ink sm:text-3xl">Checkout</h1>

      <form onSubmit={onSubmit} className="grid gap-8 pb-16 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-ink">Shipping address</h2>
            {error && <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            {/* Saved addresses */}
            {savedAddresses.length > 0 && !showForm && (
              <div className="space-y-3">
                {savedAddresses.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => { setSelectedId(a.id); setAddress(toAddress(a)); }}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition',
                      selectedId === a.id ? 'border-brand-500 ring-2 ring-brand-100' : 'border-slate-200 hover:border-slate-300',
                    )}
                  >
                    <span className={cn('mt-1 h-4 w-4 shrink-0 rounded-full border-2', selectedId === a.id ? 'border-brand-600 bg-brand-600' : 'border-slate-300')} />
                    <span className="flex-1">
                      <span className="flex items-center gap-2">
                        <span className="font-semibold text-ink">{a.fullName}</span>
                        {a.isDefault && <Badge tone="brand">Default</Badge>}
                      </span>
                      <span className="block text-sm text-ink-soft">{a.line1}{a.line2 ? `, ${a.line2}` : ''}, {a.city}, {a.state} {a.postalCode} · {a.phone}</span>
                    </span>
                  </button>
                ))}
                <button type="button" onClick={() => { setShowForm(true); setSelectedId(null); setAddress(emptyAddress); }} className="text-sm font-semibold text-brand-700 hover:underline">
                  ＋ Use a new address
                </button>
              </div>
            )}

            {/* New address form */}
            {showForm && (
              <div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" value={address.fullName} onChange={(v) => set('fullName', v)} required className="sm:col-span-2" />
                  <Field label="Phone" value={address.phone} onChange={(v) => set('phone', v)} required type="tel" />
                  <Field label="Postal code" value={address.postalCode} onChange={(v) => set('postalCode', v)} required />
                  <Field label="Address line 1" value={address.line1} onChange={(v) => set('line1', v)} required className="sm:col-span-2" />
                  <Field label="Address line 2 (optional)" value={address.line2 ?? ''} onChange={(v) => set('line2', v)} className="sm:col-span-2" />
                  <Field label="City" value={address.city} onChange={(v) => set('city', v)} required />
                  <Field label="State" value={address.state} onChange={(v) => set('state', v)} required />
                  <Field label="Country" value={address.country} onChange={(v) => set('country', v)} required />
                </div>
                <label className="mt-3 flex items-center gap-2">
                  <input type="checkbox" checked={saveAddress} onChange={(e) => setSaveAddress(e.target.checked)} className="accent-brand-600" />
                  <span className="text-sm text-ink">Save this address to my account</span>
                </label>
                {savedAddresses.length > 0 && (
                  <button type="button" onClick={() => setShowForm(false)} className="mt-3 block text-sm font-semibold text-brand-700 hover:underline">
                    ← Use a saved address
                  </button>
                )}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-lg font-semibold text-ink">Payment</h2>
            <label className="flex items-center gap-3 rounded-xl border border-brand-300 bg-brand-50 p-4">
              <input type="radio" checked readOnly className="accent-brand-600" />
              <div>
                <span className="block text-sm font-medium text-ink">Cash on delivery</span>
                <span className="block text-xs text-ink-muted">Pay in cash when your order arrives.</span>
              </div>
            </label>
          </section>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-soft lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-ink">Your order</h2>
          <ul className="mt-4 space-y-3">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex justify-between gap-3 text-sm">
                <span className="text-ink-soft">{product.name} × {quantity}</span>
                <span className="font-medium text-ink">{formatPrice(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-ink-muted">Subtotal</dt><dd className="font-medium">{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-muted">Shipping</dt><dd className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between border-t border-slate-200 pt-2"><dt className="font-semibold text-ink">Total</dt><dd className="text-base font-bold text-ink">{formatPrice(total)}</dd></div>
          </dl>
          <Button type="submit" size="lg" className="mt-6 w-full" disabled={isLoading}>
            {isLoading ? 'Placing order…' : 'Place order'}
          </Button>
        </aside>
      </form>
    </Container>
  );
}

function Field({
  label, value, onChange, className, ...rest
}: {
  label: string; value: string; onChange: (v: string) => void; className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'className'>) {
  return (
    <label className={`block ${className ?? ''}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        {...rest}
      />
    </label>
  );
}
