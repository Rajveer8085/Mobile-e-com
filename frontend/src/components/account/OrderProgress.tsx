import type { OrderStatus } from '@mobcover/shared';
import { cn } from '@/lib/cn';

const STEPS: { key: OrderStatus; label: string; icon: string }[] = [
  { key: 'PENDING', label: 'Placed', icon: '🧾' },
  { key: 'CONFIRMED', label: 'Confirmed', icon: '✅' },
  { key: 'SHIPPED', label: 'Shipped', icon: '🚚' },
  { key: 'DELIVERED', label: 'Delivered', icon: '📦' },
];

export function OrderProgress({ status }: { status: OrderStatus }) {
  if (status === 'CANCELLED') {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-center">
        <p className="text-2xl">❌</p>
        <p className="mt-1 font-semibold text-red-700">This order was cancelled</p>
        <p className="text-sm text-red-600/80">If this is a mistake, please contact support.</p>
      </div>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.key === status);
  const progressPct = STEPS.length > 1 ? (currentIndex / (STEPS.length - 1)) * 100 : 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="relative">
        {/* Track */}
        <div className="absolute left-5 right-5 top-5 h-1 -translate-y-1/2 rounded-full bg-slate-200" aria-hidden />
        <div
          className="absolute left-5 top-5 h-1 -translate-y-1/2 rounded-full bg-brand-gradient transition-all duration-500"
          style={{ width: `calc((100% - 2.5rem) * ${progressPct / 100})` }}
          aria-hidden
        />
        <ol className="relative flex justify-between">
          {STEPS.map((step, i) => {
            const done = i <= currentIndex;
            const current = i === currentIndex;
            return (
              <li key={step.key} className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white text-sm transition-all',
                    done ? 'border-transparent bg-brand-gradient text-white shadow-lift' : 'border-slate-200 text-ink-muted',
                    current && 'ring-4 ring-brand-100',
                  )}
                >
                  {step.icon}
                </span>
                <span className={cn('text-center text-xs font-semibold', done ? 'text-ink' : 'text-ink-muted')}>{step.label}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
