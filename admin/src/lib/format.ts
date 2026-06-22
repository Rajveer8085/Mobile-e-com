const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

/** paise -> "₹499" */
export const formatPrice = (paise: number) => inr.format(paise / 100);

/** "₹499" or "499" string -> paise. Returns NaN if not a number. */
export function rupeesToPaise(rupees: string | number): number {
  const n = typeof rupees === 'number' ? rupees : Number(String(rupees).replace(/[^0-9.]/g, ''));
  return Math.round(n * 100);
}

export const paiseToRupees = (paise: number) => (paise / 100).toString();

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
