'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { PageHero } from '@/components/marketing/PageHero';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function set<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="We'd love to hear from you"
        subtitle="Questions, feedback or help with an order — our team usually replies within a day."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <Container>
        <div className="grid gap-10 py-12 lg:grid-cols-[1fr_1.4fr]">
          {/* Info */}
          <div className="space-y-5">
            {[
              ['✉️', 'Email', 'support@coverkart.test', 'We reply within 24 hours'],
              ['💬', 'Live chat', 'Mon–Sat, 10am–7pm', 'Look for the bubble bottom-right'],
              ['📦', 'Order help', 'Track from your dashboard', 'Live updates at every step'],
            ].map(([icon, title, line1, line2]) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl">{icon}</span>
                <div>
                  <p className="font-semibold text-ink">{title}</p>
                  <p className="text-sm text-ink-soft">{line1}</p>
                  <p className="text-xs text-ink-muted">{line2}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-2xl text-white">✓</div>
                <h2 className="font-display text-xl font-bold text-ink">Message sent!</h2>
                <p className="mt-1 text-ink-muted">Thanks {form.name || 'there'} — we&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <h2 className="font-display text-xl font-bold text-ink">Send us a message</h2>
                <Labeled label="Your name"><input required value={form.name} onChange={(e) => set('name', e.target.value)} className={inputClass} /></Labeled>
                <Labeled label="Email"><input type="email" required value={form.email} onChange={(e) => set('email', e.target.value)} className={inputClass} /></Labeled>
                <Labeled label="Message"><textarea required rows={5} value={form.message} onChange={(e) => set('message', e.target.value)} className={inputClass} /></Labeled>
                <Button type="submit" size="lg" className="w-full">Send message</Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </>
  );
}

const inputClass =
  'w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100';

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
    </label>
  );
}
