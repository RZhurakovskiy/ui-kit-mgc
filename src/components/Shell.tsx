'use client';

import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { DOCS } from '@/registry';
import { Logo } from '@/kit';
import { ThemeMenu } from './ThemeMenu';
import { Palette } from './Palette';
import { Toc } from './Toc';

const Icon = ({ name }: { name: string }) => (
  <svg className="mg-ic" aria-hidden="true"><use href={`#i-${name}`} /></svg>
);

const NAV = [
  { key: 'docs', href: '/docs/introduction', label: 'Документация' },
  { key: 'components', href: '/components/button', label: 'Компоненты' },
  { key: 'blocks', href: '/blocks', label: 'Блоки' },
  { key: 'examples', href: '/examples', label: 'Примеры' },
  { key: 'themes', href: '/docs/theming', label: 'Темы' },
];

function sectionOf(path: string) {
  if (path.startsWith('/components')) return 'components';
  if (path.startsWith('/blocks')) return 'blocks';
  if (path.startsWith('/examples')) return 'examples';
  if (path === '/docs/theming') return 'themes';
  return 'docs';
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [sideOpen, setSideOpen] = useState(false);
  const openPalette = useRef<(() => void) | null>(null);
  const section = sectionOf(pathname);
  const landing = pathname === '/';

  // закрываем мобильное меню при переходе
  useEffect(() => setSideOpen(false), [pathname]);

  // Ссылки внутри HTML-страниц (не <Link>): клиентская навигация и скролл к якорям
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const t = e.target as HTMLElement;

      const to = t.closest<HTMLElement>('[data-to]');
      if (to) {
        e.preventDefault();
        const el = document.getElementById(to.dataset.to || '');
        el?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        return;
      }

      const a = t.closest<HTMLAnchorElement>('#dx-page a[href^="/"]');
      if (a && !a.target && !a.hasAttribute('download')) {
        e.preventDefault();
        router.push(a.getAttribute('href') || '/');
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [router]);

  // клик вне меню закрывает его на мобильных
  useEffect(() => {
    if (!sideOpen) return;
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest('#dx-side') && !t.closest('#dx-burger')) setSideOpen(false);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [sideOpen]);

  const groups: Record<string, ReturnType<typeof DOCS.sorted>> = {};
  DOCS.sorted().filter((p) => !p.skipNav).forEach((p) => (groups[p.group] = groups[p.group] || []).push(p));

  return (
    <div className="dx-app" data-shell={landing ? 'landing' : 'docs'}>
      {landing ? (
        <header className="ln-bar">
          <Link className="dx-brand" href="/" aria-label="MGC Glass — на главную">
            <Logo variant="mark" height={22} className="mg-logo--brand" />
            <span className="dx-brand__name">Glass</span>
          </Link>
          <nav className="ln-bar__nav" aria-label="Основная навигация">
            <Link href="/docs/introduction">Документация</Link>
            <Link href="/components/button">Компоненты</Link>
          </nav>
          <div className="dx-top__end"><ThemeMenu /></div>
        </header>
      ) : (
      <header className="dx-top mg-glass-1">
        <button className="mg-btn mg-btn--ghost mg-btn--icon dx-burger" id="dx-burger" type="button" aria-label="Меню навигации" onClick={() => setSideOpen((v) => !v)}>
          <Icon name="menu" />
        </button>
        <Link className="dx-brand" href="/" aria-label="MGC Glass — на главную">
          <Logo variant="horizontal" height={18} />
          <span className="dx-brand__name">Glass</span> <small>v0.1</small>
        </Link>
        <nav className="dx-nav" aria-label="Основная навигация">
          {NAV.map((n) => (
            <Link key={n.key} href={n.href} aria-current={section === n.key ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="dx-top__end">
          <button className="dx-search" id="dx-search" type="button" aria-label="Поиск по документации" onClick={() => openPalette.current?.()}>
            <Icon name="search" /><span>Поиск…</span><kbd className="mg-kbd">Ctrl K</kbd>
          </button>
          <ThemeMenu />
        </div>
      </header>
      )}

      <div className="dx-shell">
        {!landing && <aside className="dx-side" id="dx-side" aria-label="Разделы документации" {...(sideOpen ? { 'data-open': '' } : {})}>
          {DOCS.order.filter((g) => groups[g]).map((g) => (
            <Fragment key={g}>
              <h2>{g}</h2>
              {groups[g].map((p) => (
                <Link key={p.route} href={p.route} aria-current={pathname === p.route ? 'page' : undefined}>
                  {p.title}
                  {p.isNew && <span className="mg-badge" data-tone="info">New</span>}
                </Link>
              ))}
            </Fragment>
          ))}
        </aside>}
        <main className="dx-main">{children}</main>
        {!landing && <Toc />}
      </div>

      <Palette openRef={openPalette} />
    </div>
  );
}
