import { cn } from '@/lib/cn';

/** Compact star rating display. Rating is 0–5. */
export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <div className={cn('flex items-center gap-1.5 text-sm', className)} aria-label={`Rated ${value} of 5`}>
      <div className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star key={i} filled={i <= Math.floor(rounded)} half={i === Math.ceil(rounded) && !Number.isInteger(rounded)} />
        ))}
      </div>
      <span className="font-medium text-ink">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-ink-muted">({count})</span>}
    </div>
  );
}

function Star({ filled, half }: { filled: boolean; half?: boolean }) {
  const color = filled || half ? 'text-amber-400' : 'text-slate-300';
  return (
    <svg viewBox="0 0 20 20" className={cn('h-4 w-4', color)} fill="currentColor">
      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.9l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
    </svg>
  );
}
