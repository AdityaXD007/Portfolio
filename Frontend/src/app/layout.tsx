import type { Metadata } from 'next';
import { Anton, Instrument_Sans } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import './globals.css';

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aditya Karki | Full-Stack Developer',
  description:
    'Portfolio of Aditya Karki, a full-stack developer in Pokhara, Nepal.',
  keywords: [
    'Aditya Karki',
    'Portfolio',
    'Full Stack Developer',
    'Django',
    'React',
    'Next.js',
    'Flutter',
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
    <html lang="en" className={`${instrumentSans.variable} ${anton.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
