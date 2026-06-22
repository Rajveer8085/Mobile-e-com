'use client';

import { usePathname } from 'next/navigation';
import { STORE_URL } from '@/lib/env';
import { useAppSelector } from '@/store/hooks';
import { selectCurrentUser } from '@/store/slices/authSlice';

function titleFor(path: string): string {
  if (path === '/') return 'Dashboard';
  if (path.startsWith('/products/new')) return 'New product';
  if (path.startsWith('/products/')) return 'Edit product';
  if (path.startsWith('/products')) return 'Products';
  if (path.startsWith('/categories')) return 'Categories';
  if (path.startsWith('/orders')) return 'Orders';
  if (path.startsWith('/customers')) return 'Customers';
  return 'Admin';
}

export function TopBar() {
  const pathname = usePathname();
  const user = useAppSelector(selectCurrentUser);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-6 backdrop-blur">
      <div className="flex items-center gap-2 text-sm text-ink-muted">
        <span className="font-semibold text-ink">{titleFor(pathname)}</span>
      </div>
      <div className="flex items-center gap-3">
        <a
          href={STORE_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-ink hover:bg-slate-50 sm:inline-flex"
        >
          View store ↗
        </a>
        {user && (
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-sm font-medium text-ink sm:inline">{user.name}</span>
          </div>
        )}
      </div>
    </header>
  );
}
