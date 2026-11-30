/* MGC Glass для Vue 3. Работает и с Options API, и с Composition API.
 *
 *   import { createApp } from 'vue';
 *   import { MGPlugin } from './kit/vue3';
 *   import './kit/styles/index.css';
 *   createApp(App).use(MGPlugin).mount('#app');
 */
import {
  computed,
  defineComponent,
  h,
  onMounted,
  shallowRef,
  watch,
  type App,
  type ComputedRef,
  type Plugin,
  type PropType,
} from 'vue';
import { LOGO_PATHS, logoAttrs, type LogoVariant } from '../logo/logo';
import { SPRITE } from '../sprite';
import { getMGState, setDensity, setTheme, startMG, subscribeMG, type MGStartOptions } from '../state';
import { loadMG } from '../runtime/load';
import { toast } from '../toast';
import type { Density, IconName, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions } from '../types';

export type { Density, IconName, LogoVariant, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions };
export { THEME_SCRIPT } from '../theme-script';
export { LOGO_VARIANTS, LOGO_MIN_HEIGHT, logoSvg } from '../logo/logo';
export { toast, toastAttr } from '../toast';
export { loadMG };

/* ---------------------------------------------------------------- состояние */

const snapshot = shallowRef(getMGState());
subscribeMG(() => { snapshot.value = getMGState(); });

const theme = computed(() => snapshot.value.theme);
const resolvedTheme = computed(() => snapshot.value.resolvedTheme);
const density = computed(() => snapshot.value.density);
const ready = computed(() => snapshot.value.ready);

export interface MGApi {
  /** Выбор пользователя: system, light или dark. */
  readonly theme: ThemePreference;
  /** Что реально применено: light или dark. */
  readonly resolvedTheme: ResolvedTheme;
  readonly density: Density;
  /** Поведение кита загружено. */
  readonly ready: boolean;
  setTheme(theme: ThemePreference): void;
  setDensity(density: Density): void;
  toast(options: ToastOptions): Promise<ToastHandle>;
}

/** Объект для Options API: `this.$mg.theme`, `this.$mg.setTheme('dark')`. Поля реактивны. */
const api: MGApi = {
  get theme() { return theme.value; },
  get resolvedTheme() { return resolvedTheme.value; },
  get density() { return density.value; },
  get ready() { return ready.value; },
  setTheme,
  setDensity,
  toast,
};

/* ------------------------------------------------------------ composables */

export interface UseMG {
  theme: ComputedRef<ThemePreference>;
  resolvedTheme: ComputedRef<ResolvedTheme>;
  density: ComputedRef<Density>;
  ready: ComputedRef<boolean>;
  setTheme: (theme: ThemePreference) => void;
  setDensity: (density: Density) => void;
  toast: (options: ToastOptions) => Promise<ToastHandle>;
}

/** Всё сразу: тема, плотность, готовность, уведомления. */
export function useMG(): UseMG {
  return { theme, resolvedTheme, density, ready, setTheme, setDensity, toast };
}

/** Только то, что нужно переключателю темы. */
export function useTheme() {
  return { theme, resolvedTheme, setTheme };
}

export function useDensity() {
  return { density, setDensity };
}

export function useToast() {
  return { toast };
}

/* ---------------------------------------------------------------- компоненты */

export const MgIcon = defineComponent({
  name: 'MgIcon',
  props: { name: { type: String as PropType<IconName>, required: true } },
  setup(props, { attrs }) {
    return () =>
      h('svg', { ...attrs, class: ['mg-ic', attrs.class], 'aria-hidden': 'true' }, [h('use', { href: `#i-${props.name}` })]);
  },
});

export const MgLogo = defineComponent({
  name: 'MgLogo',
  props: {
    variant: { type: String as PropType<LogoVariant>, default: 'horizontal' },
    /** Высота в пикселях. По умолчанию из `--mg-logo-h` (24 px). */
    height: Number,
    /** Подпись для скринридера. Без неё логотип считается декоративным. */
    title: String,
  },
  setup(props, { attrs }) {
    return () => {
      const a = logoAttrs(props.variant, { height: props.height, title: props.title });
      return h('svg', {
        ...attrs,
        class: [a.className, attrs.class],
        style: [a.style, attrs.style as never],
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: LOGO_PATHS[props.variant].viewBox,
        fill: 'currentColor',
        focusable: 'false',
        role: a.role,
        'aria-label': a.ariaLabel,
        'aria-hidden': a.ariaHidden,
        innerHTML: a.inner,
      });
    };
  },
});

/** SVG-спрайт иконок. Кладётся один раз в корень приложения. */
export const MgSprite = defineComponent({
  name: 'MgSprite',
  setup() {
    return () =>
      h('svg', { width: 0, height: 0, style: { position: 'absolute' }, 'aria-hidden': 'true', focusable: 'false', innerHTML: SPRITE });
  },
});

export interface MgSelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

/**
 * Выбор из списка с `v-model`. Обычный `<select data-mg="select">` Vue не отслеживает:
 * кит переносит его в свою обёртку. Этот компонент создаёт список сам и держит его в синхроне.
 *
 *   <MgSelect v-model="area" :options="areas" placeholder="Выберите участок" searchable />
 */
export const MgSelect = defineComponent({
  name: 'MgSelect',
  inheritAttrs: false,
  props: {
    modelValue: { type: [String, Number] as PropType<string | number | null>, default: null },
    options: { type: Array as PropType<MgSelectOption[]>, default: () => [] },
    placeholder: { type: String, default: 'Выберите…' },
    searchable: Boolean,
    searchPlaceholder: String,
    disabled: Boolean,
    id: String,
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    const host = shallowRef<HTMLElement | null>(null);
    let select: HTMLSelectElement | null = null;

    const fill = () => {
      if (!select) return;
      select.textContent = '';
      const empty = new Option(props.placeholder, '', true, props.modelValue === null);
      empty.disabled = true;
      select.add(empty);
      for (const o of props.options) {
        const opt = new Option(o.label, String(o.value));
        opt.disabled = !!o.disabled;
        select.add(opt);
      }
      select.value = props.modelValue === null ? '' : String(props.modelValue);
      select.dispatchEvent(new Event('mg:resync'));
    };

    const push = () => {
      if (!select) return;
      const v = props.modelValue === null ? '' : String(props.modelValue);
      if (select.value !== v) {
        select.value = v;
        select.dispatchEvent(new Event('change', { bubbles: false }));
      }
    };

    onMounted(async () => {
      const el = host.value;
      if (!el) return;
      select = document.createElement('select');
      select.setAttribute('data-mg', 'select');
      select.dataset.placeholder = props.placeholder;
      if (props.searchable) select.setAttribute('data-searchable', '');
      if (props.searchPlaceholder) select.dataset.searchPlaceholder = props.searchPlaceholder;
      if (props.id) select.id = props.id;
      select.disabled = props.disabled;
      el.append(select);
      fill();
      select.addEventListener('change', () => {
        if (!select) return;
        const raw = select.value;
        const found = props.options.find((o) => String(o.value) === raw);
        const next = found ? found.value : raw;
        if (next !== props.modelValue) {
          emit('update:modelValue', next);
          emit('change', next);
        }
      });
      (await loadMG()).init(el);
    });

    watch(() => props.options, () => { fill(); }, { deep: true });
    watch(() => props.modelValue, push);
    watch(() => props.disabled, (d) => {
      const btn = host.value?.querySelector<HTMLButtonElement>('.mg-select-btn');
      if (select) select.disabled = d;
      if (btn) btn.disabled = d;
    });

    return () => h('div', { ...attrs, ref: host });
  },
});

/* -------------------------------------------------------------------- плагин */

export interface MGPluginOptions extends MGStartOptions {
  /** Зарегистрировать MgIcon, MgLogo и MgSprite глобально. По умолчанию true. */
  components?: boolean;
}

export const MGPlugin: Plugin<[MGPluginOptions?]> = {
  install(app: App, options: MGPluginOptions = {}) {
    const { components = true, ...start } = options;
    if (components) {
      app.component('MgIcon', MgIcon);
      app.component('MgLogo', MgLogo);
      app.component('MgSprite', MgSprite);
      app.component('MgSelect', MgSelect);
    }
    app.config.globalProperties.$mg = api;

    // на сервере (Nuxt, SSR) startMG ничего не делает
    const stop = startMG(start);
    const unmount = app.unmount;
    app.unmount = function (this: App) {
      stop();
      return unmount.call(this);
    };
  },
};

declare module 'vue' {
  interface ComponentCustomProperties {
    $mg: MGApi;
  }
  interface GlobalComponents {
    MgIcon: typeof MgIcon;
    MgLogo: typeof MgLogo;
    MgSprite: typeof MgSprite;
    MgSelect: typeof MgSelect;
  }
}
