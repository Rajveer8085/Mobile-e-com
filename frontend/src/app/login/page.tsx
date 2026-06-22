'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { useLoginMutation, useResendVerificationMutation } from '@/store/api/authApi';
import { useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/authSlice';

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') ?? '/account';
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [resend, { isLoading: resending }] = useResendVerificationMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [unverified, setUnverified] = useState(false);
  const [resentLink, setResentLink] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setUnverified(false);
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(setUser(res.user));
      router.push(redirect);
    } catch (err) {
      const data = (err as { status?: number; data?: { message?: string; errors?: Record<string, string[]> } });
      if (data?.status === 403 && data.data?.errors?.code?.includes('EMAIL_NOT_VERIFIED')) {
        setUnverified(true);
      } else {
        setError(data?.data?.message ?? 'Login failed');
      }
    }
  }

  async function onResend() {
    try {
      const res = await resend({ email }).unwrap();
      setResentLink(res.verifyUrl ?? null);
    } catch {
      setError('Could not resend verification email.');
    }
  }

  return (
    <div className="mx-auto max-w-md py-16">
      <h1 className="font-display text-3xl font-bold text-ink">Welcome back</h1>
      <p className="mt-1 text-ink-muted">Log in to track orders and check out faster.</p>

      {unverified ? (
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-semibold text-amber-800">Verify your email first</h2>
          <p className="mt-1 text-sm text-amber-700">
            Your account isn&apos;t verified yet. Check your inbox for the link, or resend it below.
          </p>
          <Button onClick={onResend} disabled={resending} size="sm" className="mt-3">
            {resending ? 'Sending…' : 'Resend verification link'}
          </Button>
          {resentLink && (
            <p className="mt-3 break-all rounded-lg bg-white p-3 text-xs text-ink-soft">
              Dev link:{' '}
              <Link href={resentLink.replace(/^https?:\/\/[^/]+/, '')} className="font-medium text-brand-700 underline">
                {resentLink}
              </Link>
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" required />
          <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" required />
          <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
            {isLoading ? 'Logging in…' : 'Log in'}
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-ink-muted">
        New here?{' '}
        <Link href={`/register?redirect=${encodeURIComponent(redirect)}`} className="font-semibold text-brand-700 hover:underline">
          Create an account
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

export default function LoginPage() {
  return (
    <Container>
      <Suspense fallback={<div className="py-16 text-center text-ink-muted">Loading…</div>}>
        <LoginForm />
      </Suspense>
    </Container>
  );
}
