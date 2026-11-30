/* Composables для Vue 2.6. Нужен пакет @vue/composition-api (в main.ts: Vue.use(VueCompositionAPI)). */
import { computed, type ComputedRef } from '@vue/composition-api';
import { createComposables } from '../vue2';
import type { Density, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions } from '../vue2';
import { api } from './index';

export interface UseMG {
  theme: ComputedRef<ThemePreference>;
  resolvedTheme: ComputedRef<ResolvedTheme>;
  density: ComputedRef<Density>;
  ready: ComputedRef<boolean>;
  setTheme: (theme: ThemePreference) => void;
  setDensity: (density: Density) => void;
  toast: (options: ToastOptions) => Promise<ToastHandle>;
}

const c = createComposables(computed, api);
/** Всё сразу: тема, плотность, готовность, уведомления. */
export const useMG = c.useMG as unknown as () => UseMG;
/** Только то, что нужно переключателю темы. */
export const useTheme = c.useTheme as unknown as () => Pick<UseMG, 'theme' | 'resolvedTheme' | 'setTheme'>;
export const useDensity = c.useDensity as unknown as () => Pick<UseMG, 'density' | 'setDensity'>;
export const useToast = c.useToast as unknown as () => Pick<UseMG, 'toast'>;
