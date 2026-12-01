import type { ReactNode } from 'react';
import { Shell } from '@/components/Shell';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="mg-sr" href="#dx-page">К содержимому</a>
      <Shell>{children}</Shell>
    </>
  );
}
