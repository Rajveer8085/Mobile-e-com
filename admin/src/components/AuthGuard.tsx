'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { selectIsAdmin } from '@/store/slices/authSlice';

/** Client-side guard: only renders children for an authenticated admin. */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const isAdmin = useAppSelector(selectIsAdmin);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Wait a tick for persisted auth to hydrate before deciding.
    setChecked(true);
  }, []);

  useEffect(() => {
    if (checked && !isAdmin) router.replace('/login');
  }, [checked, isAdmin, router]);

  if (!checked || !isAdmin) {
    return <div className="flex h-screen items-center justify-center text-ink-muted">Loading…</div>;
  }
  return <>{children}</>;
}
