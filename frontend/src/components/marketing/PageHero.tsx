import Link from 'next/link';
import { Container } from '@/components/ui/Container';

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-brand-gradient">
      <div className="absolute inset-0 bg-[radial-gradient(60%_120%_at_50%_0%,rgba(255,255,255,0.25),transparent_60%)]" aria-hidden />
      <Container>
        <div className="relative py-14 text-center text-white sm:py-20">
          {breadcrumb && (
            <nav className="mb-4 flex items-center justify-center gap-1 text-sm text-white/80" aria-label="Breadcrumb">
              {breadcrumb.map((b, i) => (
                <span key={b.label} className="flex items-center gap-1">
                  {i > 0 && <span>/</span>}
                  {b.href ? <Link href={b.href} className="hover:text-white">{b.label}</Link> : <span>{b.label}</span>}
                </span>
              ))}
            </nav>
          )}
          {eyebrow && <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-white/80">{eyebrow}</span>}
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">{subtitle}</p>}
        </div>
      </Container>
    </section>
  );
}
