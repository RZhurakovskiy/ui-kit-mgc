'use client';

import { useEffect, useRef, type DependencyList, type RefObject } from 'react';
import { loadMG } from '../runtime/load';

/**
 * Явно подключает поведение кита внутри одного контейнера.
 * Нужен, если отключён `autoInit` у `<MGProvider>` или разметка вставляется вручную.
 *
 *   const ref = useMGInit<HTMLDivElement>();
 *   return <div ref={ref}>…</div>;
 */
export function useMGInit<T extends HTMLElement = HTMLElement>(deps: DependencyList = []): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    let off = false;
    void loadMG().then((MG) => {
      if (!off && ref.current) MG.init(ref.current);
    });
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}
