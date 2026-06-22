import { cn } from '@/lib/cn';

type Tone = 'brand' | 'accent' | 'success' | 'warning' | 'neutral';

const tones: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700',
  accent: 'bg-accent-50 text-accent-700',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  neutral: 'bg-slate-100 text-ink-soft',
};

export function Badge({
  tone = 'brand',
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return <span className={cn('chip', tones[tone], className)}>{children}</span>;
}
