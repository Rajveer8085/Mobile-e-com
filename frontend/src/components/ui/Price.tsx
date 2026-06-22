import { cn } from '@/lib/cn';
import { discountPercent, formatPrice } from '@/lib/format';

export function Price({
  price,
  compareAtPrice = null,
  className,
  size = 'md',
}: {
  price: number;
  compareAtPrice?: number | null;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const discount = discountPercent(price, compareAtPrice);
  const priceSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-base';

  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span className={cn('font-semibold text-ink', priceSize)}>{formatPrice(price)}</span>
      {discount !== null && (
        <>
          <span className="text-sm text-ink-muted line-through">{formatPrice(compareAtPrice!)}</span>
          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-700">
            {discount}% off
          </span>
        </>
      )}
    </div>
  );
}
