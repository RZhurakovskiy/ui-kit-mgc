/* Общее состояние кита: тема, плотность, готовность поведения.
   Не зависит от фреймворка: на нём построены MGProvider (React) и плагины Vue 2 и Vue 3. */
import { loadMG } from './runtime/load';
import type { Density, MGRuntime, ResolvedTheme, ThemePreference } from './types';

export interface MGState {
  /** Выбор пользователя: system, light или dark. */
  theme: ThemePreference;
  /** Что реально применено: light или dark. */
  resolvedTheme: ResolvedTheme;
  density: Density;
  /** Поведение кита загружено. */
  ready: boolean;
}

export interface MGStartOptions {
  /** Следить за DOM и подключать поведение к новым `[data-mg]`. По умолчанию включено. */
  autoInit?: boolean;
}

export const THEMES: readonly ThemePreference[] = ['system', 'light', 'dark'];
export const DENSITIES: readonly Density[] = ['comfortable', 'compact', 'terminal'];

/** Состояние, которое видит сервер: совпадает с тем, что отдаёт ThemeScript до гидрации. */
export const SERVER_STATE: MGState = Object.freeze({ theme: 'system', resolvedTheme: 'dark', density: 'comfortable', ready: false });

function readSaved<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem('mg:' + key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

let state: MGState = SERVER_STATE;
let runtime: MGRuntime | null = null;
let users = 0;
let teardown: (() => void) | null = null;
const listeners = new Set<() => void>();

function patch(next: Partial<MGState>): void {
  const merged = { ...state, ...next };
  if (merged.theme === state.theme && merged.resolvedTheme === state.resolvedTheme && merged.density === state.density && merged.ready === state.ready) return;
  state = Object.freeze(merged);
  listeners.forEach((fn) => fn());
}

/** Текущий снимок. Объект неизменяем: новый создаётся только при изменении. */
export function getMGState(): MGState {
  return state;
}

/** Подписка на изменения. Возвращает функцию отписки. */
export function subscribeMG(fn: () => void): () => void {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

export function setTheme(theme: ThemePreference): void {
  void loadMG().then((MG) => MG.theme.set(theme));
}

export function setDensity(density: Density): void {
  void loadMG().then((MG) => MG.density.set(density));
}

/** Загруженное поведение кита или `null`, пока оно не готово. */
export function getRuntime(): MGRuntime | null {
  return runtime;
}

/**
 * Запускает синхронизацию с DOM. Можно вызывать из нескольких мест: работа
 * прекращается, когда остановлены все. Только в браузере.
 */
export function startMG(opts: MGStartOptions = {}): () => void {
  if (typeof window === 'undefined') return () => {};
  const { autoInit = true } = opts;
  users += 1;
  let stopped = false;

  if (users === 1) {
    // значения, которые ThemeScript уже применил до гидрации
    patch({
      theme: readSaved<ThemePreference>('theme', THEMES, 'system'),
      density: readSaved<Density>('density', DENSITIES, 'comfortable'),
      resolvedTheme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
    });

    let cancelled = false;
    let cleanup = () => {};
    teardown = () => { cancelled = true; cleanup(); };

    loadMG().then((MG) => {
      if (cancelled) return;
      runtime = MG;
      const sync = () => patch({ theme: MG.theme.get(), resolvedTheme: MG.theme.resolved(), density: MG.density.get(), ready: true });
      document.addEventListener('mg:theme', sync);
      document.addEventListener('mg:density', sync);
      sync();

      MG.init(document);
      let observer: MutationObserver | undefined;
      if (autoInit) {
        let queued = false;
        observer = new MutationObserver(() => {
          if (queued) return;
          queued = true;
          requestAnimationFrame(() => { queued = false; MG.init(document); });
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
      cleanup = () => {
        document.removeEventListener('mg:theme', sync);
        document.removeEventListener('mg:density', sync);
        observer?.disconnect();
      };
    });
  }

  return () => {
    if (stopped) return;
    stopped = true;
    users -= 1;
    if (users === 0 && teardown) {
      teardown();
      teardown = null;
      runtime = null;
      patch({ ready: false });
    }
  };
}
