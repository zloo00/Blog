import './globals.css';
import type { ReactNode } from 'react';
import { Space_Grotesk } from 'next/font/google';
import Header from '@/components/Header';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
});

export const metadata = {
  title: 'Blog & Profile',
  description: 'Next.js + Zustand demo with blog, theme, language, and profile editing.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.className}>
      <body>
        <Header />
        <main className="container page-grid">{children}</main>
      </body>
    </html>
  );
}
