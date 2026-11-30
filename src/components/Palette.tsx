'use client';

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DOCS } from '@/registry';

const Icon = ({ name }: { name: string }) => (
  <svg className="mg-ic" aria-hidden="true"><use href={`#i-${name}`} /></svg>
);

/** Поиск по киту: Ctrl+K или «/». Кнопка вызова находится в верхней панели. */
export function Palette({ openRef }: { openRef: React.MutableRefObject<(() => void) | null> }) {
  const router = useRouter();
  const dlg = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState('');
  const [act, setAct] = useState(0);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return DOCS.sorted().filter((p) => !s || `${p.title} ${p.name || ''} ${p.cls || ''} ${p.group || ''} ${p.keywords || ''}`.toLowerCase().includes(s));
  }, [q]);

  const open = useCallback(() => {
    setQ('');
    setAct(0);
    dlg.current?.showModal();
    input.current?.focus();
  }, []);

  useEffect(() => {
    openRef.current = open;
    const onKey = (e: KeyboardEvent) => {
      const a = document.activeElement as HTMLElement | null;
      const typing = !!a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
      else if (e.key === '/' && !typing && !document.querySelector('dialog[open]')) { e.preventDefault(); open(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, openRef]);

  const go = (route: string) => {
    dlg.current?.close();
    router.push(route);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAct((i) => Math.min(i + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAct((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && results[act]) { e.preventDefault(); go(results[act].route); }
  };

  useEffect(() => {
    document.getElementById(`r${act}`)?.scrollIntoView({ block: 'nearest' });
  }, [act]);

  const groups: Record<string, typeof results> = {};
  results.forEach((p) => (groups[p.group] = groups[p.group] || []).push(p));
  let n = -1;

  return (
    <dialog ref={dlg} className="mg-dialog mg-glass-3 dx-cmd" aria-label="Поиск по документации">
      <div className="dx-cmd__in">
        <Icon name="search" />
        <input
          ref={input}
          id="dx-q"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="dx-results"
          aria-activedescendant={results[act] ? `r${act}` : undefined}
          autoComplete="off"
          placeholder="Компонент, блок, токен…"
          aria-label="Поиск"
          value={q}
          onChange={(e) => { setQ(e.target.value); setAct(0); }}
          onKeyDown={onKeyDown}
        />
        <span className="mg-kbd">Esc</span>
      </div>
      <div className="dx-cmd__list" id="dx-results" role="listbox">
        {results.length === 0 && <div className="mg-listbox__empty">Ничего не найдено</div>}
        {Object.keys(groups).map((g) => (
          <Fragment key={g}>
            <h3>{g}</h3>
            {groups[g].map((p) => {
              const i = ++n;
              return (
                <a
                  key={p.route}
                  href={p.route}
                  role="option"
                  id={`r${i}`}
                  aria-selected={i === act}
                  {...(i === act ? { 'data-active': '' } : {})}
                  onPointerMove={() => setAct(i)}
                  onClick={(e) => { e.preventDefault(); go(p.route); }}
                >
                  {p.title}
                  <small>{p.name || p.cls || ''}</small>
                </a>
              );
            })}
          </Fragment>
        ))}
      </div>
      <div className="dx-cmd__foot">
        <span><span className="mg-kbd">↑</span><span className="mg-kbd">↓</span> выбор</span>
        <span><span className="mg-kbd">↵</span> открыть</span>
      </div>
    </dialog>
  );
}
