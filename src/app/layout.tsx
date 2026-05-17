import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FORMA Studio — Design Agency',
  description:
    'FORMA is a design-led studio building brands, interfaces, and digital products that move. UI/UX Design, Web Development, Branding & Digital Marketing.',
  keywords: ['design agency', 'UI UX design', 'web development', 'branding', 'digital marketing'],
  authors: [{ name: 'FORMA Studio' }],
  openGraph: {
    title: 'FORMA Studio — Design Agency',
    description: 'We craft digital experiences that move.',
    type: 'website',
    siteName: 'FORMA Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FORMA Studio — Design Agency',
    description: 'We craft digital experiences that move.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
