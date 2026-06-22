'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { cn } from '@/lib/cn';
import { useLogout } from '@/lib/useLogout';
import { useAppSelector } from '@/store/hooks';
import { selectAuthInitialized, selectCurrentUser, selectIsAuthenticated } from '@/store/slices/authSlice';

const NAV = [
  { href: '/account', label: 'Dashboard', icon: '🏠' },
  { href: '/account/orders', label: 'My orders', icon: '📦' },
  { href: '/account/addresses', label: 'Addresses', icon: '📍' },
  { href: '/account/profile', label: 'Profile', icon: '👤' },
  { href: '/wishlist', label: 'Wishlist', icon: '♥' },
];

export function AccountShell({ title, children }: { title: string; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useLogout();
  const initialized = useAppSelector(selectAuthInitialized);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectCurrentUser);

  useEffect(() => {
    if (initialized && !isAuthenticated) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
  }, [initialized, isAuthenticated, router, pathname]);

  if (!initialized || !isAuthenticated) {
    return <Container><div className="py-20 text-center text-ink-muted">Loading…</div></Container>;
  }

  const isActive = (href: string) => (href === '/account' ? pathname === '/account' : pathname.startsWith(href));

  return (
    <Container>
      <div className="grid gap-8 py-10 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit">
          <div className="rounded-2xl bg-brand-gradient p-5 text-white">
            <p className="text-sm text-white/80">Welcome back,</p>
            <p className="font-display text-lg font-bold">{user?.name}</p>
            <p className="truncate text-xs text-white/70">{user?.email}</p>
          </div>
          <nav className="mt-4 space-y-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                  isActive(n.href) ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-slate-100',
                )}
              >
                <span>{n.icon}</span> {n.label}
              </Link>
            ))}
            <button
              onClick={() => logout('/')}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <span>↩️</span> Log out
            </button>
          </nav>
        </aside>

        <div>
          <h1 className="mb-6 font-display text-2xl font-bold text-ink sm:text-3xl">{title}</h1>
          {children}
        </div>
      </div>
    </Container>
  );
}
