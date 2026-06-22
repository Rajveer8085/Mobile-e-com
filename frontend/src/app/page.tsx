import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductGrid } from '@/components/product/ProductGrid';
import { Newsletter } from '@/components/marketing/Newsletter';
import { getCategories, getProducts } from '@/lib/api';

export const revalidate = 120;

const TESTIMONIALS = [
  { name: 'Aarav S.', text: 'The rugged case survived a drop from my bike. Genuinely impressed with the build quality.', city: 'Pune' },
  { name: 'Meera K.', text: 'Slimmest clear case I have owned and it has not yellowed in 4 months. Fast COD delivery too.', city: 'Bengaluru' },
  { name: 'Rohit D.', text: 'Leather folio looks premium and the card slots are super handy. Worth every rupee.', city: 'Delhi' },
];

export default async function HomePage() {
  const [productsRes, categories] = await Promise.all([
    getProducts({ sort: 'newest', pageSize: 12 }).catch(() => ({ items: [], page: 1, pageSize: 12, total: 0, totalPages: 1 })),
    getCategories().catch(() => []),
  ]);
  const featured = productsRes.items.slice(0, 8);
  const deals = productsRes.items.filter((p) => p.compareAtPrice).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-glow">
        <Container>
          <div className="grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
            <div className="animate-fade-up">
              <Badge tone="accent">★ Rated 4.8 by 12,000+ customers</Badge>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
                Covers that fit your <span className="text-gradient">phone & your vibe</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-ink-soft">
                Premium cases for iPhone & Samsung — clear, silicone, leather, rugged and wallet.
                Built to protect, designed to turn heads.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/products" className={buttonClasses('primary', 'lg')}>Shop all covers</Link>
                <Link href="/products?sort=price_asc" className={buttonClasses('outline', 'lg')}>View deals</Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-ink-muted">
                <span className="flex items-center gap-2"><span className="text-lg">🚚</span> Free shipping ₹499+</span>
                <span className="flex items-center gap-2"><span className="text-lg">↩️</span> 7-day returns</span>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-card">
                <Image
                  src="https://picsum.photos/seed/coverkart-hero/1200/900"
                  alt="A collection of premium mobile phone covers"
                  fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-card sm:block">
                <p className="text-2xl font-extrabold text-ink">200+</p>
                <p className="text-xs text-ink-muted">cover designs</p>
              </div>
              <div className="absolute -right-4 top-6 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-card sm:block">
                <p className="text-2xl font-extrabold text-gradient">3m</p>
                <p className="text-xs text-ink-muted">drop tested</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Phone brand strip */}
      <section className="border-y border-slate-200 bg-white">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-5 text-sm font-semibold text-ink-muted">
            <span className="text-ink-soft">Perfect fit for</span>
            {['iPhone 15', 'iPhone 14', 'Galaxy S24', 'Galaxy S23', 'iPhone 13', 'Galaxy FE'].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-14">
          <Container>
            <SectionHeading eyebrow="Browse" title="Shop by category" action={{ href: '/products', label: 'View all' }} />
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/categories/${c.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-50">
                    {c.imageUrl && (
                      <Image src={c.imageUrl} alt={c.name} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    )}
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-sm font-semibold text-ink group-hover:text-brand-700">{c.name}</p>
                    <p className="text-xs text-ink-muted">{c.productCount ?? 0} items</p>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* New arrivals */}
      <section className="bg-slate-50 py-14">
        <Container>
          <SectionHeading eyebrow="Fresh" title="New arrivals" subtitle="The latest covers, just added to the store." action={{ href: '/products?sort=newest', label: 'See all' }} />
          <ProductGrid products={featured} />
        </Container>
      </section>

      {/* Deals */}
      {deals.length > 0 && (
        <section className="py-14">
          <Container>
            <div className="overflow-hidden rounded-3xl bg-brand-gradient">
              <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-[1fr_2fr] lg:items-center">
                <div className="text-white">
                  <Badge tone="warning" className="bg-white/20 text-white">🔥 Limited time</Badge>
                  <h2 className="mt-4 font-display text-3xl font-extrabold">Deals of the week</h2>
                  <p className="mt-2 text-white/85">Save big on best-sellers. While stocks last.</p>
                  <Link href="/products?sort=price_asc" className={buttonClasses('secondary', 'md', 'mt-5 bg-white !text-brand-700 hover:bg-white/90')}>Shop all deals</Link>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {deals.map((p) => {
                    const img = p.images[0];
                    return (
                      <Link key={p.id} href={`/products/${p.slug}`} className="group rounded-2xl bg-white p-3 transition-transform hover:-translate-y-1">
                        <div className="relative mb-2 aspect-square overflow-hidden rounded-xl bg-slate-50">
                          {img && <Image src={img.url} alt={p.name} fill sizes="160px" className="object-cover transition-transform group-hover:scale-105" />}
                        </div>
                        <p className="line-clamp-1 text-xs font-semibold text-ink">{p.name}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Benefits */}
      <section className="py-14">
        <Container>
          <SectionHeading eyebrow="Why CoverKart" title="Built different" center />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['🛡️', 'Real protection', 'Drop-tested designs with raised edges and reinforced corners.'],
              ['✨', 'Premium finish', 'Anti-yellowing, soft-touch and genuine materials that last.'],
              ['📐', 'Precision fit', 'Exact cutouts for every button, port and camera.'],
              ['💸', 'Fair pricing', 'Direct-to-you prices with COD and free shipping over ₹499.'],
            ].map(([icon, title, sub]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 text-center transition-shadow hover:shadow-card">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl">{icon}</div>
                <h3 className="font-display font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{sub}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-14">
        <Container>
          <SectionHeading eyebrow="Loved by thousands" title="What customers say" center />
          <div className="grid gap-5 sm:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="text-amber-400" aria-hidden>★★★★★</div>
                <blockquote className="mt-3 text-sm leading-relaxed text-ink-soft">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name} <span className="font-normal text-ink-muted">· {t.city}</span></figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <Newsletter />
    </>
  );
}
