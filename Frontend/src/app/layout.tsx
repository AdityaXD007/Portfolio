import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aditya Karki | Portfolio',
  description:
    'Portfolio of Aditya Karki, a Full Stack Python Django Developer from Pokhara, Nepal.',
  keywords: [
    'Aditya Karki',
    'Portfolio',
    'Full Stack Developer',
    'Django',
    'React',
    'SEO',
    'Pokhara',
    'Nepal',
  ],
  icons: {
    icon: '/favicon.png',
  },
  alternates: {
    canonical: 'https://aditya-karki.com.np',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
