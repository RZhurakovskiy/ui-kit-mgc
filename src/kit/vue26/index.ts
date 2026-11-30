/* MGC Glass для Vue 2.6. Options API: плагин, `this.$mg` и миксин.
 * Composition API в 2.6 даёт пакет @vue/composition-api, composables лежат в ./composition.
 *
 *   import Vue from 'vue';
 *   import { MGPlugin } from './kit/vue26';
 *   import './kit/styles/index.css';
 *   Vue.use(MGPlugin);
 *   new Vue({ render: (h) => h(App) }).$mount('#app');
 */
import Vue from 'vue';
import { createMGApi, createMixin, createPlugin } from '../vue2';

/** Общий реактивный мост. Его же использует ./composition. */
export const api = createMGApi(Vue.observable);

export const MGPlugin = createPlugin(api);
/** Миксин для Options API без глобального `$mg`. */
export const mgMixin = createMixin(api);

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
