import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { PageHero } from '@/components/marketing/PageHero';
import { Prose } from '@/components/marketing/Prose';

export const metadata: Metadata = {
  title: 'Shipping & Returns',
  description: 'Shipping charges, delivery timelines, and our easy 7-day return and refund policy.',
  alternates: { canonical: '/shipping-returns' },
};

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies"
        title="Shipping & Returns"
        subtitle="Fast delivery, fair shipping, and hassle-free returns."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Shipping & Returns' }]}
      />
      <Container>
        <Prose className="mx-auto max-w-3xl py-12">
          <h2>Shipping</h2>
          <ul>
            <li><strong>Charges:</strong> Flat ₹49 shipping. Free on all orders above ₹499.</li>
            <li><strong>Delivery time:</strong> 3–6 business days to most pincodes in India.</li>
            <li><strong>Tracking:</strong> Follow your order live from your dashboard at every stage.</li>
            <li><strong>Cash on delivery:</strong> Available across serviceable pincodes.</li>
          </ul>

          <h2>Returns</h2>
          <p>Changed your mind or the cover does not fit? No problem.</p>
          <ul>
            <li>Request a return within <strong>7 days</strong> of delivery from your orders page.</li>
            <li>Items must be unused and in their original packaging.</li>
            <li>We arrange a pickup at no extra cost for eligible returns.</li>
          </ul>

          <h2>Refunds</h2>
          <p>Once your return is received and inspected, refunds are processed within <strong>5–7 business days</strong>. For COD orders, we issue store credit or a bank transfer.</p>

          <h2>Warranty</h2>
          <p>Rugged cases include a 1-year warranty against manufacturing defects. Contact us with your order number to make a claim.</p>

          <h2>Need help?</h2>
          <p>Visit our <a href="/faq">FAQ</a> or <a href="/contact">contact us</a> — we are happy to help.</p>
        </Prose>
      </Container>
    </>
  );
}
