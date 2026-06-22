'use client';

import { useState } from 'react';
import type { AddressInput, SavedAddress } from '@mobcover/shared';
import { AccountShell } from '@/components/account/AccountShell';
import { AddressForm } from '@/components/account/AddressForm';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/slices/authSlice';
import {
  useCreateAddressMutation,
  useDeleteAddressMutation,
  useGetAddressesQuery,
  useSetDefaultAddressMutation,
  useUpdateAddressMutation,
} from '@/store/api/accountApi';

export default function AddressesPage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { data, isLoading } = useGetAddressesQuery(undefined, { skip: !isAuthenticated });
  const [createAddress, { isLoading: creating }] = useCreateAddressMutation();
  const [updateAddress, { isLoading: updating }] = useUpdateAddressMutation();
  const [deleteAddress] = useDeleteAddressMutation();
  const [setDefault] = useSetDefaultAddressMutation();

  const [mode, setMode] = useState<{ type: 'add' } | { type: 'edit'; address: SavedAddress } | null>(null);
  const addresses = data?.items ?? [];

  async function onSubmit(input: AddressInput) {
    if (mode?.type === 'edit') await updateAddress({ id: mode.address.id, body: input }).unwrap();
    else await createAddress(input).unwrap();
    setMode(null);
  }

  return (
    <AccountShell title="Addresses">
      {mode ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="mb-4 font-semibold text-ink">{mode.type === 'edit' ? 'Edit address' : 'Add a new address'}</h2>
          <AddressForm
            initial={mode.type === 'edit' ? mode.address : undefined}
            submitting={creating || updating}
            onSubmit={onSubmit}
            onCancel={() => setMode(null)}
          />
        </div>
      ) : (
        <>
          <div className="mb-5 flex justify-end">
            <Button onClick={() => setMode({ type: 'add' })}>+ Add address</Button>
          </div>

          {isLoading ? (
            <p className="py-10 text-center text-ink-muted">Loading addresses…</p>
          ) : addresses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-ink-muted">No saved addresses yet.</p>
              <Button onClick={() => setMode({ type: 'add' })} className="mt-4">Add your first address</Button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {addresses.map((a) => (
                <div key={a.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold text-ink">{a.fullName}</p>
                    {a.isDefault && <Badge tone="brand">Default</Badge>}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {a.line1}{a.line2 ? `, ${a.line2}` : ''}<br />
                    {a.city}, {a.state} {a.postalCode}<br />
                    {a.country}<br />
                    {a.phone}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium">
                    <button onClick={() => setMode({ type: 'edit', address: a })} className="text-brand-700 hover:underline">Edit</button>
                    {!a.isDefault && <button onClick={() => setDefault(a.id)} className="text-ink-soft hover:text-ink">Set default</button>}
                    <button onClick={() => { if (confirm('Delete this address?')) deleteAddress(a.id); }} className="text-red-600 hover:underline">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </AccountShell>
  );
}
