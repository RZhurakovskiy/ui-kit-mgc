'use client';

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { SERVER_STATE, getMGState, setDensity, setTheme, startMG, subscribeMG } from '../state';
import type { Density, ResolvedTheme, ThemePreference } from '../types';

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

export interface MGProviderProps {
  children: ReactNode;
  /**
   * Следить за DOM и подключать поведение к новым элементам `[data-mg]`
   * (например, после клиентской навигации). По умолчанию включено.
   */
  autoInit?: boolean;
}

export function MGProvider({ children, autoInit = true }: MGProviderProps) {
  const s = useSyncExternalStore(subscribeMG, getMGState, () => SERVER_STATE);

  useEffect(() => startMG({ autoInit }), [autoInit]);

  const value = useMemo<MGContextValue>(
    () => ({ theme: s.theme, resolvedTheme: s.resolvedTheme, setTheme, density: s.density, setDensity, ready: s.ready }),
    [s],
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
