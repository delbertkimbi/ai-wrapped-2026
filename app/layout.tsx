import type { Metadata } from 'next';
import { DM_Mono, DM_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' });
const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400','500'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: '2026 AI Wrapped — Your year, exposed.',
  description: 'The questions. The obsessions. The 1:14 a.m. “quick questions.” See what your year in AI says about you.',
  openGraph: { title: '2026 AI Wrapped — Your year, exposed.', description: 'Your AI knows a lot about you. Let’s see what your year says.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${display.variable} ${mono.variable}`}>{children}</body></html>;
}
