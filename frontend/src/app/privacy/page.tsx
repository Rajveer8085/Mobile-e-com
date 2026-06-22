import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/marketing/PageHero';
import { Prose } from '@/components/marketing/Prose';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How CoverKart collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="Last updated 1 June 2026" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Privacy' }]} />
      <Container>
        <Prose className="mx-auto max-w-3xl py-12">
          <p>Your privacy matters to us. This policy explains what information we collect and how we use it.</p>

          <h2>Information we collect</h2>
          <ul>
            <li><strong>Account details:</strong> your name, email and password (stored securely, hashed).</li>
            <li><strong>Order information:</strong> shipping address, phone number and order history.</li>
            <li><strong>Usage data:</strong> basic analytics such as pages visited, to improve the store.</li>
          </ul>

          <h2>How we use your information</h2>
          <ul>
            <li>To process and deliver your orders.</li>
            <li>To verify your account and keep it secure.</li>
            <li>To send order updates and, with your consent, occasional offers.</li>
            <li>To improve our products and website experience.</li>
          </ul>

          <h2>Cookies</h2>
          <p>We use essential cookies to keep you signed in and to remember your cart. We do not sell your personal data.</p>

          <h2>Data security</h2>
          <p>Passwords are hashed and authentication uses secure, HTTP-only cookies. We restrict access to personal data to authorised staff only.</p>

          <h2>Your rights</h2>
          <p>You can access, correct or delete your account information at any time from your dashboard, or by contacting us.</p>

          <h2>Contact</h2>
          <p>For privacy requests, email <a href="mailto:privacy@coverkart.test">privacy@coverkart.test</a>.</p>
        </Prose>
      </Container>
    </>
  );
}
