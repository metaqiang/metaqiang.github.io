import type { Metadata } from 'next';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/noto-sans-sc';
import '@fontsource-variable/jetbrains-mono';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/sections.css';
import '@/styles/responsive.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://metaqiang.github.io'),
  title: 'Yuanqiang Yu — Machine Learning Engineer',
  description:
    'Machine Learning Engineer at Alibaba Group working on LLM post-training, reinforcement learning, agent memory, and scalable agent systems.',
  applicationName: 'Yuanqiang Yu',
  authors: [{ name: 'Yuanqiang Yu', url: 'https://metaqiang.github.io' }],
  creator: 'Yuanqiang Yu',
  keywords: [
    'Yuanqiang Yu',
    'LLM Agents',
    'LLM Post-Training',
    'Reinforcement Learning',
    'Agent Memory',
    'Alibaba Group',
    'Tianjin University',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Yuanqiang Yu — Machine Learning Engineer',
    description:
      'Machine Learning Engineer working on LLM post-training, reinforcement learning, agent memory, and scalable agent systems.',
    url: 'https://metaqiang.github.io',
    siteName: 'Yuanqiang Yu',
    type: 'profile',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Yuanqiang Yu — Machine Learning Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yuanqiang Yu — Machine Learning Engineer',
    description:
      'Machine Learning Engineer working on LLM post-training, reinforcement learning, agent memory, and scalable agent systems.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
