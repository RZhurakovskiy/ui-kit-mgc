'use client';

import { useEffect, type RefObject } from 'react';

/** Слушает событие кита `mg:*`. React не умеет вешать такие события через пропсы. */
export function useMGEvent<T extends HTMLElement>(
  ref: RefObject<T | null>,
  type: string,
  handler: (event: CustomEvent) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fn = (event: Event) => handler(event as CustomEvent);
    el.addEventListener(type, fn);
    return () => el.removeEventListener(type, fn);
  }, [ref, type, handler]);
}
