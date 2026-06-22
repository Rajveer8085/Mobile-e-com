import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PageHero } from '@/components/marketing/PageHero';

export const metadata: Metadata = {
  title: 'About us',
  description: 'CoverKart designs premium, perfectly-fitting phone covers in India — protection that does not compromise on style.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Covers, done right"
        subtitle="We started CoverKart because protecting your phone shouldn't mean hiding it in something ugly."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      <Container>
        {/* Story */}
        <div className="grid items-center gap-10 py-14 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 shadow-card">
            <Image src="https://picsum.photos/seed/coverkart-about/1000/750" alt="The CoverKart workshop" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-ink">Designed in India, built to last</h2>
            <p className="mt-4 text-ink-soft">
              Every cover we make is modelled to the exact phone — precise cutouts, raised edges and materials that
              actually hold up. No generic moulds, no flimsy plastic.
            </p>
            <p className="mt-4 text-ink-soft">
              From slim clear cases to 3-metre drop-tested rugged armour, we obsess over the details so your phone
              stays safe and still looks great.
            </p>
            <Link href="/products" className={buttonClasses('primary', 'md', 'mt-6')}>Explore the collection</Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-brand-gradient p-8 text-center text-white sm:grid-cols-4">
          {[['200+', 'Cover designs'], ['50k+', 'Phones protected'], ['4.8★', 'Average rating'], ['7-day', 'Easy returns']].map(([v, l]) => (
            <div key={l}>
              <p className="font-display text-3xl font-extrabold">{v}</p>
              <p className="mt-1 text-sm text-white/85">{l}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="py-14">
          <SectionHeading eyebrow="What we stand for" title="Our values" center />
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              ['🎯', 'Fit first', 'If it does not fit perfectly, we do not ship it. Period.'],
              ['🌱', 'Honest materials', 'Quality polycarbonate, silicone and leather — no nasty shortcuts.'],
              ['🤝', 'Customer obsessed', 'Real humans, fast support, and returns that are actually easy.'],
            ].map(([icon, title, sub]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-50 text-2xl">{icon}</div>
                <h3 className="font-display font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
