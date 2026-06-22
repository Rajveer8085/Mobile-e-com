import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Prose } from '@/components/marketing/Prose';
import { getPost, POSTS } from '@/lib/blog';
import { formatDate } from '@/lib/format';
import { SITE_URL } from '@/lib/env';

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Article not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${slug}`,
      images: [{ url: post.cover }],
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.cover,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
  };

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-3xl py-10">
        <nav className="flex items-center gap-1 text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-ink">Home</Link><span>/</span>
          <Link href="/blog" className="hover:text-ink">Blog</Link>
        </nav>

        <Badge tone="accent" className="mt-5">{post.tag}</Badge>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{post.title}</h1>
        <p className="mt-3 text-sm text-ink-muted">{post.author} · {formatDate(post.date)} · {post.readMins} min read</p>

        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
          <Image src={post.cover} alt={post.title} fill priority sizes="(max-width:768px) 100vw, 768px" className="object-cover" />
        </div>

        <Prose className="mt-8" >
          <div dangerouslySetInnerHTML={{ __html: post.body }} />
        </Prose>
      </article>

      {related.length > 0 && (
        <section className="mx-auto max-w-3xl border-t border-slate-200 py-10">
          <h2 className="mb-5 font-display text-xl font-bold text-ink">Keep reading</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 hover:shadow-card">
                <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <Image src={p.cover} alt={p.title} fill sizes="96px" className="object-cover" />
                </div>
                <span className="flex flex-col justify-center">
                  <span className="line-clamp-2 text-sm font-semibold text-ink group-hover:text-brand-700">{p.title}</span>
                  <span className="mt-1 text-xs text-ink-muted">{p.readMins} min read</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
