'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface Item { id: string; text: string }

/** «На этой странице»: заголовки h2 текущей страницы + подсветка активного по скроллу. */
export function Toc() {
  const pathname = usePathname();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const page = document.getElementById('dx-page');
    const hs = page ? Array.from(page.querySelectorAll<HTMLElement>('h2[id]')) : [];
    setItems(hs.map((h) => ({ id: h.id, text: h.textContent || '' })));
    setActive('');
    if (!hs.length) return;
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive((e.target as HTMLElement).id); }),
      { rootMargin: '-84px 0px -70% 0px' },
    );
    hs.forEach((h) => spy.observe(h));
    return () => spy.disconnect();
  }, [pathname]);

  return (
    <aside className="dx-toc" id="dx-toc" aria-label="На этой странице">
      {items.length > 0 && (
        <>
          <h2>На этой странице</h2>
          {items.map((i) => (
            <a key={i.id} href="#" data-to={i.id} {...(active === i.id ? { 'data-active': '' } : {})}>{i.text}</a>
          ))}
        </>
      )}
    </aside>
  );
}
