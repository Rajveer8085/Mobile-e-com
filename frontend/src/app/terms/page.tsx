import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/marketing/PageHero';
import { Prose } from '@/components/marketing/Prose';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms and conditions governing your use of CoverKart and any purchases you make.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" subtitle="Last updated 1 June 2026" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Terms' }]} />
      <Container>
        <Prose className="mx-auto max-w-3xl py-12">
          <p>Welcome to CoverKart. By accessing or using our website and placing an order, you agree to these Terms &amp; Conditions. Please read them carefully.</p>

          <h2>1. Use of the website</h2>
          <p>You agree to use CoverKart only for lawful purposes. You must not misuse the site, attempt to gain unauthorised access, or interfere with its normal operation.</p>

          <h2>2. Accounts</h2>
          <p>To place an order you must create an account and verify your email address. You are responsible for keeping your login credentials secure and for all activity under your account.</p>

          <h2>3. Products & pricing</h2>
          <ul>
            <li>All prices are listed in Indian Rupees (₹) and are inclusive of applicable taxes unless stated otherwise.</li>
            <li>We make every effort to display product colours and details accurately; slight variations may occur.</li>
            <li>We reserve the right to correct pricing errors and to limit order quantities.</li>
          </ul>

          <h2>4. Orders & payment</h2>
          <p>Placing an order is an offer to buy. We confirm orders by updating their status in your account. Cash on Delivery is currently our supported payment method. We may cancel an order if a product is out of stock or a pricing error is detected.</p>

          <h2>5. Shipping</h2>
          <p>Delivery timelines are estimates and not guaranteed. Title and risk pass to you on delivery. See our <a href="/shipping-returns">Shipping &amp; Returns</a> policy for details.</p>

          <h2>6. Returns & refunds</h2>
          <p>Eligible items may be returned within 7 days of delivery. Refunds are processed after the returned item passes inspection.</p>

          <h2>7. Intellectual property</h2>
          <p>All content on this site — including logos, text, images and designs — is owned by CoverKart or its licensors and may not be reproduced without permission.</p>

          <h2>8. Limitation of liability</h2>
          <p>To the maximum extent permitted by law, CoverKart is not liable for any indirect or consequential damages arising from the use of our products or website.</p>

          <h2>9. Changes to these terms</h2>
          <p>We may update these terms from time to time. Continued use of the site after changes constitutes acceptance of the revised terms.</p>

          <h2>10. Contact</h2>
          <p>Questions about these terms? Email us at <a href="mailto:support@coverkart.test">support@coverkart.test</a>.</p>
        </Prose>
      </Container>
    </>
  );
}
