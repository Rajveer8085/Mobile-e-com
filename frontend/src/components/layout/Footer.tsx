import Link from 'next/link';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/env';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50">
      {/* Trust strip */}
      <div className="border-b border-slate-200 bg-white">
        <Container>
          <div className="grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
            {[
              ['🚚', 'Free shipping', 'On orders over ₹499'],
              ['💸', 'Cash on delivery', 'Pay when it arrives'],
              ['↩️', '7-day returns', 'No questions asked'],
              ['🛡️', 'Secure & warranty', 'Covered for a year'],
            ].map(([icon, title, sub]) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl">{icon}</span>
                <div>
                  <p className="text-sm font-semibold text-ink">{title}</p>
                  <p className="text-xs text-ink-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center" aria-label={SITE_NAME}>
              <Image src="/images/brand/logo.png" alt={SITE_NAME} width={72} height={72} className="h-16 w-auto" />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-muted">{SITE_TAGLINE}. Protection that fits your phone and your style — designed in India.</p>
            <div className="mt-4 flex gap-2">
              {['Visa', 'UPI', 'Mastercard', 'COD'].map((m) => (
                <span key={m} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-ink-soft">{m}</span>
              ))}
            </div>
          </div>
          <FooterCol title="Shop" links={[
            { label: 'All covers', href: '/products' },
            { label: 'Clear cases', href: '/categories/clear-cases' },
            { label: 'Rugged cases', href: '/categories/rugged-cases' },
            { label: 'Wallet cases', href: '/categories/wallet-cases' },
            { label: 'Deals', href: '/products?sort=price_asc' },
          ]} />
          <FooterCol title="Help" links={[
            { label: 'FAQ', href: '/faq' },
            { label: 'Track order', href: '/account/orders' },
            { label: 'Shipping & returns', href: '/shipping-returns' },
            { label: 'Contact us', href: '/contact' },
          ]} />
          <FooterCol title="Company" links={[
            { label: 'About us', href: '/about' },
            { label: 'Blog', href: '/blog' },
            { label: 'Terms & conditions', href: '/terms' },
            { label: 'Privacy policy', href: '/privacy' },
          ]} />
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-200 py-6 text-sm text-ink-muted sm:flex-row">
          <p>© {year} {SITE_NAME}. All rights reserved.</p>
          <p>Made with ♥ for phone lovers across India.</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {links.map((l) => (
          <li key={l.label}><Link href={l.href} className="text-sm text-ink-muted hover:text-brand-700">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
