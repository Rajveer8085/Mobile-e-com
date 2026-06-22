import Link from 'next/link';
import { cn } from '@/lib/cn';

/** Server-rendered pagination — preserves existing query params. */
export function Pagination({
  page,
  totalPages,
  searchParams,
  basePath = '/products',
}: {
  page: number;
  totalPages: number;
  searchParams: Record<string, string | undefined>;
  basePath?: string;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (p: number) => {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    params.set('page', String(p));
    return `${basePath}?${params.toString()}`;
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );

  return (
    <nav className="mt-8 flex items-center justify-center gap-1" aria-label="Pagination">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
          Prev
        </Link>
      )}
      {pages.map((p, i) => {
        const prev = pages[i - 1];
        const gap = prev !== undefined && p - prev > 1;
        return (
          <span key={p} className="flex items-center">
            {gap && <span className="px-2 text-ink-muted">…</span>}
            <Link
              href={hrefFor(p)}
              aria-current={p === page ? 'page' : undefined}
              className={cn(
                'min-w-9 rounded-lg border px-3 py-2 text-center text-sm',
                p === page ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 hover:bg-slate-50',
              )}
            >
              {p}
            </Link>
          </span>
        );
      })}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-50">
          Next
        </Link>
      )}
    </nav>
  );
}
