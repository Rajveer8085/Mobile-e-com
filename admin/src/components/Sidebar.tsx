'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';
import { ADMIN_NAME } from '@/lib/env';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout, selectCurrentUser } from '@/store/slices/authSlice';

const links = [
  { href: '/', label: 'Dashboard', icon: '🏠' },
  { href: '/products', label: 'Products', icon: '📦' },
  { href: '/categories', label: 'Categories', icon: '🗂️' },
  { href: '/orders', label: 'Orders', icon: '🧾' },
  { href: '/customers', label: 'Customers', icon: '👥' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center gap-2 px-5">
        <Image src="/images/brand/logo.png" alt={ADMIN_NAME} width={40} height={40} className="h-9 w-auto" />
        <span className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-700">admin</span>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
              isActive(l.href) ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-slate-100',
            )}
          >
            <span aria-hidden>{l.icon}</span> {l.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-4">
        {user && <p className="mb-2 truncate text-xs text-ink-muted">{user.email}</p>}
        <button
          type="button"
          onClick={() => { dispatch(logout()); router.push('/login'); }}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-ink hover:bg-slate-50"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
