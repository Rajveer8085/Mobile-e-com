'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Field, Input } from '@/components/ui';
import Image from 'next/image';
import { ADMIN_NAME } from '@/lib/env';
import { useLoginMutation } from '@/store/api/adminApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCredentials, selectIsAdmin } from '@/store/slices/authSlice';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isAdmin = useAppSelector(selectIsAdmin);
  const [login, { isLoading }] = useLoginMutation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAdmin) router.replace('/');
  }, [isAdmin, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await login({ email, password }).unwrap();
      if (res.user.role !== 'ADMIN') {
        setError('This account does not have admin access.');
        return;
      }
      dispatch(setCredentials({ user: res.user, tokens: res.tokens }));
      router.replace('/');
    } catch (err) {
      const message = (err as { data?: { message?: string } })?.data?.message ?? 'Login failed';
      setError(message);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-sm p-8">
        <div className="mb-6 text-center">
          <Image src="/images/brand/logo.png" alt={ADMIN_NAME} width={72} height={72} priority className="mx-auto h-16 w-auto" />
          <p className="mt-2 text-sm text-ink-muted">Sign in to the admin panel</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <Field label="Email">
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </Field>
          <Field label="Password">
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
          </Field>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
