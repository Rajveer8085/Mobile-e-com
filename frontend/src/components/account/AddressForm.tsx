'use client';

import { useState } from 'react';
import type { AddressInput, SavedAddress } from '@mobcover/shared';
import { Button } from '@/components/ui/Button';

const empty: AddressInput = {
  fullName: '', phone: '', line1: '', line2: '', city: '', state: '', postalCode: '', country: 'India', isDefault: false,
};

export function AddressForm({
  initial,
  submitting,
  submitLabel = 'Save address',
  onSubmit,
  onCancel,
}: {
  initial?: SavedAddress;
  submitting?: boolean;
  submitLabel?: string;
  onSubmit: (input: AddressInput) => void | Promise<void>;
  onCancel?: () => void;
}) {
  const [form, setForm] = useState<AddressInput>(initial ? { ...initial } : empty);
  const set = <K extends keyof AddressInput>(k: K, v: AddressInput[K]) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <Field label="Full name" className="sm:col-span-2" value={form.fullName} onChange={(v) => set('fullName', v)} required />
      <Field label="Phone" value={form.phone} onChange={(v) => set('phone', v)} required />
      <Field label="Postal code" value={form.postalCode} onChange={(v) => set('postalCode', v)} required />
      <Field label="Address line 1" className="sm:col-span-2" value={form.line1} onChange={(v) => set('line1', v)} required />
      <Field label="Address line 2 (optional)" className="sm:col-span-2" value={form.line2 ?? ''} onChange={(v) => set('line2', v)} />
      <Field label="City" value={form.city} onChange={(v) => set('city', v)} required />
      <Field label="State" value={form.state} onChange={(v) => set('state', v)} required />
      <Field label="Country" value={form.country} onChange={(v) => set('country', v)} required />
      <label className="flex items-center gap-2 sm:col-span-2">
        <input type="checkbox" checked={form.isDefault ?? false} onChange={(e) => set('isDefault', e.target.checked)} className="accent-brand-600" />
        <span className="text-sm text-ink">Set as default address</span>
      </label>
      <div className="flex gap-3 sm:col-span-2">
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : submitLabel}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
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
