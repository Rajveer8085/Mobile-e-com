import Link from 'next/link';
import { cn } from '@/lib/cn';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  center = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('mb-7 flex flex-wrap items-end justify-between gap-3', center && 'flex-col items-center text-center', className)}>
      <div className={cn(center && 'mx-auto max-w-2xl')}>
        {eyebrow && (
          <span className="mb-2 inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent-600">{eyebrow}</span>
        )}
        <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-xl text-ink-muted">{subtitle}</p>}
      </div>
      {action && !center && (
        <Link href={action.href} className="group inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">
          {action.label}
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  );
}
