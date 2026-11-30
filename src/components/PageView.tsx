'use client';

import { useEffect, useMemo, useRef } from 'react';
import { DOCS } from '@/registry';
import { renderNotFound, renderPage } from '@/registry/render';
import { loadMG } from '@/kit/runtime/load';
import { LandingFx } from './LandingFx';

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

      // <script> из innerHTML сам не выполняется: пересоздаём один раз.
      // В dev React вызывает эффект дважды, повторный запуск удваивал обработчики (два тоста).
      el.querySelectorAll('script').forEach((s) => {
        if (s.dataset.ran === '1') return;
        const n = document.createElement('script');
        n.dataset.ran = '1';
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

      el.querySelectorAll<HTMLElement>('[data-usage]').forEach((box) => {
        const saved = localStorage.getItem('dx:fw') || 'html';
        const apply = (id: string) => {
          box.querySelectorAll<HTMLButtonElement>('[data-usage-tab]').forEach((b) => {
            b.setAttribute('aria-selected', String(b.dataset.usageTab === id));
          });
          box.querySelectorAll<HTMLElement>('[data-usage-panel]').forEach((p) => {
            p.hidden = p.dataset.usagePanel !== id;
          });
          localStorage.setItem('dx:fw', id);
        };
        if (box.querySelector(`[data-usage-panel="${saved}"]`)) apply(saved);
        box.addEventListener('click', (e) => {
          const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-usage-tab]');
          if (b?.dataset.usageTab) apply(b.dataset.usageTab);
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
    <>
      <article
        key={route}
        ref={ref}
        className="dx-page dx-in"
        id="dx-page"
        tabIndex={-1}
        data-wide={page?.wide ? '' : undefined}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {page?.fx ? <LandingFx route={route} /> : null}
    </>
  );
}
