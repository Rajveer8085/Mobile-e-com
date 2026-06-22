import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { buttonClasses } from '@/components/ui/Button';
import { Accordion, type AccordionItem } from '@/components/ui/Accordion';
import { PageHero } from '@/components/marketing/PageHero';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about ordering, shipping, returns, payments and product care at CoverKart.',
  alternates: { canonical: '/faq' },
};

const GROUPS: { title: string; items: AccordionItem[] }[] = [
  {
    title: 'Orders & payment',
    items: [
      { question: 'What payment methods do you accept?', answer: 'We currently support Cash on Delivery (COD) across India. Online payments (UPI, cards, netbanking) are coming soon.' },
      { question: 'Can I change or cancel my order?', answer: 'You can cancel any order while it is still in the “Pending” or “Confirmed” stage from your dashboard. Once shipped, it can no longer be cancelled but can be returned.' },
      { question: 'Do I need an account to order?', answer: 'Yes — a verified account lets you track orders, save addresses and check out faster. Creating one takes under a minute.' },
    ],
  },
  {
    title: 'Shipping & delivery',
    items: [
      { question: 'How much does shipping cost?', answer: 'Shipping is a flat ₹49, and free on all orders over ₹499.' },
      { question: 'How long will delivery take?', answer: 'Most orders are delivered within 3–6 business days depending on your location. You can track progress live from your dashboard.' },
      { question: 'Do you ship across India?', answer: 'Yes, we deliver to all serviceable pincodes across India, including COD.' },
    ],
  },
  {
    title: 'Returns & warranty',
    items: [
      { question: 'What is your return policy?', answer: 'We offer easy 7-day returns. If a cover does not fit or you are not happy, request a return from your orders page and we will arrange a pickup.' },
      { question: 'Is there a warranty?', answer: 'Rugged cases come with a 1-year warranty against manufacturing defects. Reach out with your order number and we will sort it out.' },
      { question: 'When will I get my refund?', answer: 'Refunds for prepaid orders are processed within 5–7 business days of the returned item passing inspection. For COD, we issue store credit or a bank transfer.' },
    ],
  },
  {
    title: 'Product & care',
    items: [
      { question: 'How do I know a case fits my phone?', answer: 'Every product lists the exact compatible model (e.g. “iPhone 15 Pro”). Match it to your phone and you are good to go.' },
      { question: 'Will a clear case turn yellow?', answer: 'Our clear cases use anti-yellowing, hard-coated polycarbonate that stays clearer far longer than standard TPU. Read more on our blog.' },
      { question: 'Are the cases wireless-charging compatible?', answer: 'Yes — all our cases are designed to work with wireless and MagSafe-style charging unless noted otherwise.' },
    ],
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GROUPS.flatMap((g) =>
      g.items.map((i) => ({
        '@type': 'Question',
        name: i.question,
        acceptedAnswer: { '@type': 'Answer', text: i.answer },
      })),
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        eyebrow="Help center"
        title="Frequently asked questions"
        subtitle="Everything you need to know about ordering, shipping, returns and caring for your covers."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
      />

      <Container>
        <div className="mx-auto max-w-3xl space-y-10 py-12">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="mb-4 font-display text-xl font-bold text-ink">{g.title}</h2>
              <Accordion items={g.items} />
            </div>
          ))}

          <div className="rounded-2xl bg-brand-gradient p-8 text-center text-white">
            <h2 className="font-display text-2xl font-bold">Still have questions?</h2>
            <p className="mt-1 text-white/85">Our team is happy to help.</p>
            <Link href="/contact" className={buttonClasses('secondary', 'md', 'mt-5 bg-white !text-brand-700 hover:bg-white/90')}>Contact support</Link>
          </div>
        </div>
      </Container>
    </>
  );
}
