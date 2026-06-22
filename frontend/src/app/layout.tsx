import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Providers from '@/store/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { getCategories } from '@/lib/api';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/env';

// Self-hosted variable fonts — fast, no layout shift, good INP/LCP.
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const sora = Sora({ subsets: ['latin'], display: 'swap', weight: ['600', '700', '800'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    'Shop premium mobile covers and cases for iPhone and Samsung. Clear, silicone, leather, rugged and wallet cases with fast delivery and cash on delivery across India.',
  keywords: ['mobile covers', 'phone cases', 'iPhone cases', 'Samsung cases', 'back covers'],
  applicationName: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description: 'Premium mobile covers & cases for every phone.',
    url: SITE_URL,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Fetch categories for the nav; never let it break rendering.
  let categories: Awaited<ReturnType<typeof getCategories>> = [];
  try {
    categories = await getCategories();
  } catch {
    categories = [];
  }

  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Navbar categories={categories} />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
