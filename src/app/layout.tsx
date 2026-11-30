import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import '@/kit/styles/index.css';
import '@/styles/docs.css';
import '@/styles/landing.css';

import { MGSprite } from '@/kit/react/MGSprite';
import { ThemeScript } from '@/kit/react/ThemeScript';
import { Shell } from '@/components/Shell';

export const metadata: Metadata = {
  title: { default: 'MGC Glass · UI-кит для MES', template: '%s · MGC Glass' },
  description: 'Дизайн-система производственных интерфейсов MES со стеклянной эстетикой.',
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" data-theme="dark" data-density="comfortable" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <MGSprite />
        <div className="mg-backdrop" aria-hidden="true"><i /><i /><i /></div>
        <a className="mg-sr" href="#dx-page">К содержимому</a>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
