'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button, buttonClasses } from '@/components/ui/Button';
import { useResendVerificationMutation, useVerifyEmailMutation } from '@/store/api/authApi';
import { useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/authSlice';

type Status = 'idle' | 'verifying' | 'success' | 'error';

function VerifyEmailInner() {
  const router = useRouter();
  const params = useSearchParams();
  const token = params.get('token');
  const dispatch = useAppDispatch();

  const [verifyEmail] = useVerifyEmailMutation();
  const [resend, { isLoading: resending }] = useResendVerificationMutation();
  const [status, setStatus] = useState<Status>(token ? 'verifying' : 'idle');
  const [email, setEmail] = useState('');
  const [resentLink, setResentLink] = useState<string | null>(null);
  const ran = useRef(false);

  useEffect(() => {
    if (!token || ran.current) return;
    ran.current = true;
    (async () => {
      try {
        const res = await verifyEmail({ token }).unwrap();
        dispatch(setUser(res.user));
        setStatus('success');
        setTimeout(() => router.push('/account'), 1800);
      } catch {
        setStatus('error');
      }
    })();
  }, [token, verifyEmail, dispatch, router]);

  async function onResend(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await resend({ email }).unwrap();
      setResentLink(res.verifyUrl ?? null);
    } catch {
      setResentLink(null);
    }
  }

  if (status === 'verifying') {
    return <Centered title="Verifying your email…" body="Hang tight, this only takes a moment." icon="⏳" />;
  }

  if (status === 'success') {
    return (
      <Centered title="Email verified! 🎉" body="You're all set. Taking you to your dashboard…" icon="✅">
        <Link href="/account" className={buttonClasses('primary', 'md', 'mt-5')}>Go to dashboard</Link>
      </Centered>
    );
  }

  if (status === 'error') {
    return (
      <Centered title="Link invalid or expired" body="No worries — request a fresh verification link below." icon="⚠️">
        <ResendForm email={email} setEmail={setEmail} onSubmit={onResend} resending={resending} resentLink={resentLink} />
      </Centered>
    );
  }

  // idle (no token): let them request a link
  return (
    <Centered title="Verify your email" body="Enter your email and we'll send you a new verification link." icon="✉️">
      <ResendForm email={email} setEmail={setEmail} onSubmit={onResend} resending={resending} resentLink={resentLink} />
    </Centered>
  );
}

function Centered({ title, body, icon, children }: { title: string; body: string; icon: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-3xl">{icon}</div>
      <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-ink-muted">{body}</p>
      {children}
    </div>
  );
}

function ResendForm({
  email, setEmail, onSubmit, resending, resentLink,
}: {
  email: string; setEmail: (v: string) => void; onSubmit: (e: React.FormEvent) => void; resending: boolean; resentLink: string | null;
}) {
  return (
    <div className="mt-6 text-left">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com"
          className="h-11 flex-1 rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
        <Button type="submit" disabled={resending}>{resending ? 'Sending…' : 'Resend link'}</Button>
      </form>
      {resentLink && (
        <p className="mt-3 break-all rounded-xl bg-brand-50 p-3 text-xs text-ink-soft">
          Dev link:{' '}
          <Link href={resentLink.replace(/^https?:\/\/[^/]+/, '')} className="font-medium text-brand-700 underline">{resentLink}</Link>
        </p>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Container>
      <Suspense fallback={<div className="py-20 text-center text-ink-muted">Loading…</div>}>
        <VerifyEmailInner />
      </Suspense>
    </Container>
  );
}
