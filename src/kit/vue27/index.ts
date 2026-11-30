/* MGC Glass для Vue 2.7. Работает и с Options API, и с Composition API (встроен в 2.7).
 *
 *   import Vue from 'vue';
 *   import { MGPlugin } from './kit/vue27';
 *   import './kit/styles/index.css';
 *   Vue.use(MGPlugin);
 *   new Vue({ render: (h) => h(App) }).$mount('#app');
 */
import Vue, { computed, type ComputedRef } from 'vue';
import { createComposables, createMGApi, createMixin, createPlugin } from '../vue2';
import type { Density, MGApi, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions } from '../vue2';

const api = createMGApi(Vue.observable);

export const MGPlugin = createPlugin(api);
/** Миксин для Options API без глобального `$mg`. */
export const mgMixin = createMixin(api);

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

export { MgIcon, MgLogo, MgSelect, MgSprite, THEME_SCRIPT, LOGO_VARIANTS, LOGO_MIN_HEIGHT, logoSvg, toast, toastAttr, loadMG } from '../vue2';
export type {
  Density,
  IconName,
  LogoVariant,
  MGApi,
  MGPluginOptions,
  MgSelectOption,
  ResolvedTheme,
  ThemePreference,
  ToastHandle,
  ToastOptions,
} from '../vue2';
