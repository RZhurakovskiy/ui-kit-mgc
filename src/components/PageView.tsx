'use client';

import { useEffect, useMemo, useRef } from 'react';
import { DOCS } from '@/registry';
import { renderNotFound, renderPage } from '@/registry/render';
import { loadMG } from '@/kit/runtime/load';

/**
 * Страница документации. HTML собирается из реестра и отдаётся уже на сервере,
 * поведение кита (MG.init, mount страницы) подключается после гидрации.
 */
export function PageView({ route }: { route: string }) {
  const page = DOCS.byRoute(route);
  const html = useMemo(() => (page ? renderPage(page) : renderNotFound()), [page]);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let cancelled = false;
    loadMG().then((MG) => {
      const el = ref.current;
      if (cancelled || !el || el.dataset.ready === route) return;
      el.dataset.ready = route;

      // <script> из innerHTML сам не выполняется: пересоздаём
      el.querySelectorAll('script').forEach((s) => {
        const n = document.createElement('script');
        n.textContent = s.textContent;
        s.replaceWith(n);
      });

      // переключатель ширины у блоков
      el.querySelectorAll<HTMLInputElement>('[data-frame-ctl] input').forEach((r) => {
        r.addEventListener('change', () => {
          const frame = r.closest('[data-demo]')?.querySelector<HTMLElement>('.dx-frame');
          if (frame) frame.dataset.w = r.value;
        });
      });

      MG.init(el);
      page?.mount?.(el);
    });
    return () => {
      cancelled = true;
    };
  }, [route, page]);

  return (
    <article
      key={route}
      ref={ref}
      className="dx-page dx-in"
      id="dx-page"
      tabIndex={-1}
      data-wide={page?.wide ? '' : undefined}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
