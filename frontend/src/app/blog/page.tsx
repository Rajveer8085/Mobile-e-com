import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { PageHero } from '@/components/marketing/PageHero';
import { POSTS } from '@/lib/blog';
import { formatDate } from '@/lib/format';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Guides, care tips and stories about phone covers, protection and accessories from the CoverKart team.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  const [featured, ...rest] = POSTS;

  return (
    <>
      <PageHero
        eyebrow="The CoverKart blog"
        title="Guides, tips & stories"
        subtitle="Everything about choosing, using and caring for your phone covers."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <Container>
        <div className="py-12">
          {featured && (
            <Link href={`/blog/${featured.slug}`} className="group grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white md:grid-cols-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 md:aspect-auto">
                <Image src={featured.cover} alt={featured.title} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" priority />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <Badge tone="accent">{featured.tag}</Badge>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink group-hover:text-brand-700 sm:text-3xl">{featured.title}</h2>
                <p className="mt-3 text-ink-muted">{featured.excerpt}</p>
                <p className="mt-4 text-sm text-ink-muted">{featured.author} · {formatDate(featured.date)} · {featured.readMins} min read</p>
              </div>
            </Link>
          )}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image src={post.cover} alt={post.title} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <Badge tone="brand" className="self-start">{post.tag}</Badge>
                  <h3 className="mt-3 font-display text-lg font-bold text-ink group-hover:text-brand-700">{post.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-ink-muted">{formatDate(post.date)} · {post.readMins} min read</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
