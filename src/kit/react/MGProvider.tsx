'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { loadMG } from '../runtime/load';
import type { Density, MGRuntime, ResolvedTheme, ThemePreference } from '../types';

export interface MGContextValue {
  /** Выбор пользователя: system, light или dark. */
  theme: ThemePreference;
  /** Что реально применено: light или dark. */
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
  density: Density;
  setDensity: (density: Density) => void;
  /** Поведение кита загружено. */
  ready: boolean;
}

const MGContext = createContext<MGContextValue | null>(null);

function readSaved<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem('mg:' + key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

export interface MGProviderProps {
  children: ReactNode;
  /**
   * Следить за DOM и подключать поведение к новым элементам `[data-mg]`
   * (например, после клиентской навигации). По умолчанию включено.
   */
  autoInit?: boolean;
}

export function MGProvider({ children, autoInit = true }: MGProviderProps) {
  const [theme, setThemeState] = useState<ThemePreference>('system');
  const [resolvedTheme, setResolved] = useState<ResolvedTheme>('dark');
  const [density, setDensityState] = useState<Density>('comfortable');
  const [runtime, setRuntime] = useState<MGRuntime | null>(null);

  useEffect(() => {
    // значения, которые ThemeScript уже применил до гидрации
    setThemeState(readSaved<ThemePreference>('theme', ['system', 'light', 'dark'], 'system'));
    setDensityState(readSaved<Density>('density', ['comfortable', 'compact', 'terminal'], 'comfortable'));
    setResolved(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

    let cancelled = false;
    let cleanup = () => {};

    loadMG().then((MG) => {
      if (cancelled) return;
      setRuntime(MG);

      const sync = () => {
        setThemeState(MG.theme.get());
        setResolved(MG.theme.resolved());
        setDensityState(MG.density.get());
      };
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
          requestAnimationFrame(() => {
            queued = false;
            MG.init(document);
          });
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }

      cleanup = () => {
        document.removeEventListener('mg:theme', sync);
        document.removeEventListener('mg:density', sync);
        observer?.disconnect();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [autoInit]);

  const setTheme = useCallback((t: ThemePreference) => { void loadMG().then((MG) => MG.theme.set(t)); }, []);
  const setDensity = useCallback((d: Density) => { void loadMG().then((MG) => MG.density.set(d)); }, []);

  const value = useMemo<MGContextValue>(
    () => ({ theme, resolvedTheme, setTheme, density, setDensity, ready: runtime !== null }),
    [theme, resolvedTheme, setTheme, density, setDensity, runtime],
  );

  return <MGContext.Provider value={value}>{children}</MGContext.Provider>;
}

/** Тема, плотность и состояние кита. Работает только внутри `<MGProvider>`. */
export function useMG(): MGContextValue {
  const ctx = useContext(MGContext);
  if (!ctx) throw new Error('useMG / useTheme нужно вызывать внутри <MGProvider>');
  return ctx;
}

/** Только то, что нужно переключателю темы. */
export function useTheme() {
  const { theme, resolvedTheme, setTheme } = useMG();
  return { theme, resolvedTheme, setTheme };
}

export function useDensity() {
  const { density, setDensity } = useMG();
  return { density, setDensity };
}
