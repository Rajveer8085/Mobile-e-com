import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';
import Providers from '@/store/Providers';
import { ADMIN_NAME } from '@/lib/env';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });
const sora = Sora({ subsets: ['latin'], display: 'swap', weight: ['600', '700', '800'], variable: '--font-display' });

export const metadata: Metadata = {
  title: ADMIN_NAME,
  description: 'Manage products, categories and orders.',
  robots: { index: false, follow: false }, // admin should never be indexed
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
