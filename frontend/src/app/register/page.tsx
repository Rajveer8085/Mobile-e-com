'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button, buttonClasses } from '@/components/ui/Button';
import { useRegisterMutation } from '@/store/api/authApi';

function RegisterForm() {
  const params = useSearchParams();
  const redirect = params.get('redirect') ?? '/account';
  const [registerUser, { isLoading }] = useRegisterMutation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ email: string; verifyUrl: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await registerUser({ name, email, password }).unwrap();
      setDone({ email: res.user.email, verifyUrl: res.verifyUrl });
    } catch (err) {
      setError((err as { data?: { message?: string } })?.data?.message ?? 'Registration failed');
    }
  }

  if (done) {
    const relative = done.verifyUrl.replace(/^https?:\/\/[^/]+/, '');
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-3xl">✉️</div>
        <h1 className="font-display text-2xl font-bold text-ink">Check your email</h1>
        <p className="mt-2 text-ink-muted">
          We&apos;ve sent a verification link to <strong className="text-ink">{done.email}</strong>.
          Click it to activate your account, then log in.
        </p>
        <div className="mt-6 rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-4 text-left">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Developer mode (no mailer)</p>
          <p className="mt-1 text-sm text-ink-soft">Use this link to verify instantly:</p>
          <Link href={relative} className={buttonClasses('primary', 'sm', 'mt-3 w-full')}>Verify my email now →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md py-16">
      <h1 className="font-display text-3xl font-bold text-ink">Create your account</h1>
      <p className="mt-1 text-ink-muted">Save addresses, track orders and check out faster.</p>

      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <Field label="Full name" type="text" value={name} onChange={setName} autoComplete="name" required />
        <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" required />
        <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="new-password" required minLength={8} />
        <p className="text-xs text-ink-muted">Use at least 8 characters.</p>
        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? 'Creating account…' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Already have an account?{' '}
        <Link href={`/login?redirect=${encodeURIComponent(redirect)}`} className="font-semibold text-brand-700 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

function Field({
  label, type, value, onChange, ...rest
}: {
  label: string; type: string; value: string; onChange: (v: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        {...rest}
      />
    </label>
  );
}

export default function RegisterPage() {
  return (
    <Container>
      <Suspense fallback={<div className="py-16 text-center text-ink-muted">Loading…</div>}>
        <RegisterForm />
      </Suspense>
    </Container>
  );
}
