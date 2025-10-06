import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CosmicBadge from '@/components/CosmicBadge';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Madaba Marketplace - سوق مادبا للمنتجات المحلية',
  description: 'منصة سوق إلكتروني تربط نساء مادبا المبدعات بالمشترين في الأردن والعالم - E-commerce marketplace connecting talented women artisans from Madaba with customers worldwide',
  keywords: 'madaba, marketplace, handicrafts, jordan, handmade, artisan, local products, مادبا, حرف يدوية',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string;

  return (
    <html lang="ar" dir="rtl">
      <head>
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  );
}