/* Ленивая загрузка поведения кита. Работает только в браузере: на сервере промис не создаётся. */
import type { MGRuntime } from '../types';

let ready: Promise<MGRuntime> | null = null;

export function loadMG(): Promise<MGRuntime> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('MGC Glass: поведение кита доступно только в браузере'));
  }
  if (!ready) {
    ready = import('./core')
      .then(() => import('./components'))
      .then(() => import('./extra'))
      .then(() => import('./wave2'))
      .then(() => import('./wave3'))
      .then(() => window.MG as MGRuntime);
  }
  return ready;
}
