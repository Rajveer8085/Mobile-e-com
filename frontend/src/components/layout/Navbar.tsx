'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import type { Category } from '@mobcover/shared';
import { Container } from '@/components/ui/Container';
import { SITE_NAME } from '@/lib/env';
import { cn } from '@/lib/cn';
import { useAppSelector } from '@/store/hooks';
import { selectCartCount } from '@/store/slices/cartSlice';
import { selectWishlistCount } from '@/store/slices/wishlistSlice';
import { selectCurrentUser } from '@/store/slices/authSlice';
import { useMounted } from '@/lib/useMounted';
import { useLogout } from '@/lib/useLogout';

const PROMOS = [
  '🚚  Free shipping on orders over ₹499',
  '💸  Cash on delivery available across India',
  '↩️  7-day easy returns',
  '🛡️  1-year warranty on rugged cases',
];

export function Navbar({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useLogout();
  const mounted = useMounted();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistCount);
  const user = useAppSelector(selectCurrentUser);

  const [drawer, setDrawer] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [query, setQuery] = useState('');
  const shopRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  // Close menus on route change.
  useEffect(() => { setDrawer(false); setShopOpen(false); setAccountOpen(false); }, [pathname]);

  // Close dropdowns on outside click.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (shopRef.current && !shopRef.current.contains(e.target as Node)) setShopOpen(false);
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    setDrawer(false);
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement marquee */}
      <div className="overflow-hidden bg-ink text-white">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap py-2 text-xs font-medium">
          {[...PROMOS, ...PROMOS].map((p, i) => (
            <span key={i} className="px-2">{p}</span>
          ))}
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-slate-200 glass">
        <Container>
          <div className="flex h-16 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="rounded-xl p-2 hover:bg-slate-100 lg:hidden"
            >
              <MenuIcon className="h-6 w-6" />
            </button>

            <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={SITE_NAME}>
              <Image src="/images/brand/logo.png" alt={SITE_NAME} width={48} height={48} priority className="h-11 w-auto" />
            </Link>

            {/* Desktop nav */}
            <nav className="ml-2 hidden items-center gap-1 lg:flex">
              <div ref={shopRef} className="relative">
                <button
                  type="button"
                  onClick={() => setShopOpen((v) => !v)}
                  aria-expanded={shopOpen}
                  className={cn('flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold hover:bg-slate-100', shopOpen && 'bg-slate-100')}
                >
                  Shop <ChevronIcon className={cn('h-4 w-4 transition-transform', shopOpen && 'rotate-180')} />
                </button>
                {shopOpen && (
                  <div className="absolute left-0 top-full mt-2 w-[34rem] animate-fade-up rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
                    <div className="grid grid-cols-2 gap-1">
                      {categories.map((c) => (
                        <Link
                          key={c.id}
                          href={`/categories/${c.slug}`}
                          className="flex items-center gap-3 rounded-xl p-3 hover:bg-slate-50"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700">
                            {c.name.charAt(0)}
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-ink">{c.name}</span>
                            <span className="block text-xs text-ink-muted">{c.productCount ?? 0} products</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link href="/products" className="mt-2 block rounded-xl bg-brand-gradient px-4 py-2.5 text-center text-sm font-semibold text-white">
                      Shop all covers →
                    </Link>
                  </div>
                )}
              </div>
              <NavLink href="/products?sort=price_asc">Deals</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/about">About</NavLink>
            </nav>

            {/* Search */}
            <form onSubmit={onSearch} className="ml-auto hidden flex-1 justify-center md:flex">
              <label className="relative block w-full max-w-md">
                <span className="sr-only">Search products</span>
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by phone model, brand…"
                  className="h-11 w-full rounded-full border border-slate-300 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                />
              </label>
            </form>

            {/* Account + cart */}
            <div className="ml-auto flex items-center gap-1 md:ml-0">
              <div ref={accountRef} className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-sm font-medium hover:bg-slate-100"
                  aria-expanded={accountOpen}
                >
                  <UserIcon className="h-5 w-5" />
                  <span className="hidden lg:inline">{mounted && user ? user.name.split(' ')[0] : 'Account'}</span>
                </button>
                {accountOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 animate-fade-up rounded-2xl border border-slate-200 bg-white p-2 shadow-card">
                    {mounted && user ? (
                      <>
                        <div className="px-3 py-2">
                          <p className="text-sm font-semibold text-ink">{user.name}</p>
                          <p className="truncate text-xs text-ink-muted">{user.email}</p>
                        </div>
                        <MenuItem href="/account">Dashboard</MenuItem>
                        <MenuItem href="/account/orders">My orders</MenuItem>
                        <button
                          onClick={() => logout('/')}
                          className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                        >
                          Log out
                        </button>
                      </>
                    ) : (
                      <>
                        <MenuItem href="/login">Log in</MenuItem>
                        <MenuItem href="/register">Create account</MenuItem>
                        <div className="my-1 border-t border-slate-100" />
                        <MenuItem href="/account/orders">Track an order</MenuItem>
                      </>
                    )}
                  </div>
                )}
              </div>

              <Link href="/wishlist" className="relative hidden rounded-xl p-2.5 hover:bg-slate-100 sm:block" aria-label={`Wishlist, ${mounted ? wishlistCount : 0} items`}>
                <HeartIcon className="h-6 w-6" />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <Link href="/cart" className="relative rounded-xl p-2.5 hover:bg-slate-100" aria-label={`Cart, ${mounted ? cartCount : 0} items`}>
                <CartIcon className="h-6 w-6" />
                {mounted && cartCount > 0 && (
                  <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} aria-hidden />
          <div className="absolute left-0 top-0 h-full w-[86%] max-w-sm overflow-y-auto bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center" aria-label={SITE_NAME}>
                <Image src="/images/brand/logo.png" alt={SITE_NAME} width={44} height={44} className="h-10 w-auto" />
              </Link>
              <button onClick={() => setDrawer(false)} aria-label="Close menu" className="rounded-xl p-2 hover:bg-slate-100"><CloseIcon className="h-6 w-6" /></button>
            </div>
            <form onSubmit={onSearch} className="mt-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search covers…"
                className="h-11 w-full rounded-full border border-slate-300 px-4 text-sm outline-none focus:border-brand-400"
              />
            </form>
            <nav className="mt-5 space-y-1">
              <DrawerLink href="/products">Shop all</DrawerLink>
              {categories.map((c) => (
                <DrawerLink key={c.id} href={`/categories/${c.slug}`}>{c.name}</DrawerLink>
              ))}
              <div className="my-2 border-t border-slate-100" />
              <DrawerLink href="/products?sort=price_asc">Deals</DrawerLink>
              <DrawerLink href="/wishlist">Wishlist{mounted && wishlistCount > 0 ? ` (${wishlistCount})` : ''}</DrawerLink>
              <DrawerLink href="/blog">Blog</DrawerLink>
              <DrawerLink href="/about">About</DrawerLink>
              <DrawerLink href="/faq">FAQ</DrawerLink>
              <div className="my-2 border-t border-slate-100" />
              {mounted && user ? (
                <>
                  <DrawerLink href="/account">My dashboard</DrawerLink>
                  <button onClick={() => { setDrawer(false); logout('/'); }} className="block w-full rounded-xl px-3 py-2.5 text-left font-medium text-red-600 hover:bg-red-50">Log out</button>
                </>
              ) : (
                <>
                  <DrawerLink href="/login">Log in</DrawerLink>
                  <DrawerLink href="/register">Create account</DrawerLink>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="rounded-xl px-3 py-2 text-sm font-semibold text-ink-soft hover:bg-slate-100 hover:text-ink">{children}</Link>;
}
function MenuItem({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="block rounded-xl px-3 py-2 text-sm font-medium text-ink-soft hover:bg-slate-50 hover:text-ink">{children}</Link>;
}
function DrawerLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="block rounded-xl px-3 py-2.5 font-medium text-ink-soft hover:bg-slate-100 hover:text-ink">{children}</Link>;
}

function MenuIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>; }
function CloseIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /></svg>; }
function ChevronIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function SearchIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" strokeLinecap="round" /></svg>; }
function UserIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 4-6 8-6s8 2 8 6" strokeLinecap="round" /></svg>; }
function CartIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13L5.4 5M7 13l-1.6 3.5A1 1 0 006.3 18H17" strokeLinecap="round" strokeLinejoin="round" /><circle cx="9" cy="20" r="1.4" /><circle cx="16" cy="20" r="1.4" /></svg>; }
function HeartIcon({ className }: { className?: string }) { return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21s-7.5-4.6-10-9.3C.7 9 1.6 5.6 4.6 4.6 6.8 3.9 9 5 12 8c3-3 5.2-4.1 7.4-3.4 3 1 3.9 4.4 2.6 7.1C19.5 16.4 12 21 12 21z" strokeLinejoin="round" /></svg>; }
