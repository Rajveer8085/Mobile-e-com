import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container>
      <div className="mx-auto max-w-md py-24 text-center">
        <p className="text-sm font-semibold text-brand-700">404</p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Page not found</h1>
        <p className="mt-2 text-ink-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className={buttonClasses('primary', 'lg', 'mt-6')}>Back to home</Link>
      </div>
    </Container>
  );
}
