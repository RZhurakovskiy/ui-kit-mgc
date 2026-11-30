/* Общая часть адаптеров для Vue 2.7 и Vue 2.6. Сам Vue здесь не импортируется:
 * реактивность (`Vue.observable`) и `computed` передаёт тонкая обёртка vue27 или vue26. */
import type { CreateElement, PluginObject, RenderContext, VNode, VueConstructor } from 'vue';
import { LOGO_PATHS, logoAttrs, type LogoVariant } from '../logo/logo';
import { loadMG } from '../runtime/load';
import { SPRITE } from '../sprite';
import { getMGState, setDensity, setTheme, startMG, subscribeMG, type MGStartOptions } from '../state';
import { toast } from '../toast';
import type { Density, IconName, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions } from '../types';

export type { Density, IconName, LogoVariant, ResolvedTheme, ThemePreference, ToastHandle, ToastOptions };
export { THEME_SCRIPT } from '../theme-script';
export { LOGO_VARIANTS, LOGO_MIN_HEIGHT, logoSvg } from '../logo/logo';
export { toast, toastAttr } from '../toast';
export { loadMG };

/* ---------------------------------------------------------------- состояние */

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

/** Минимальный вид ref, одинаковый для Vue 2.7 и @vue/composition-api. */
export interface ReadonlyRef<T> {
  readonly value: T;
}

export type ComputedFactory = <T>(getter: () => T) => ReadonlyRef<T>;

/** Реактивный мост к общему состоянию кита. `observable` это `Vue.observable`. */
export function createMGApi(observable: <T extends object>(o: T) => T): MGApi {
  const s = observable({ ...getMGState() });
  subscribeMG(() => { Object.assign(s, getMGState()); });
  return {
    get theme() { return s.theme; },
    get resolvedTheme() { return s.resolvedTheme; },
    get density() { return s.density; },
    get ready() { return s.ready; },
    setTheme,
    setDensity,
    toast,
  };
}

/* ------------------------------------------------------------ composables */

export interface UseMG {
  theme: ReadonlyRef<ThemePreference>;
  resolvedTheme: ReadonlyRef<ResolvedTheme>;
  density: ReadonlyRef<Density>;
  ready: ReadonlyRef<boolean>;
  setTheme: (theme: ThemePreference) => void;
  setDensity: (density: Density) => void;
  toast: (options: ToastOptions) => Promise<ToastHandle>;
}

export function createComposables(computed: ComputedFactory, api: MGApi) {
  // Создаём при первом вызове: @vue/composition-api (Vue 2.6) работает только после Vue.use()
  let refs: Pick<UseMG, 'theme' | 'resolvedTheme' | 'density' | 'ready'> | null = null;
  const r = () =>
    (refs ??= {
      theme: computed(() => api.theme),
      resolvedTheme: computed(() => api.resolvedTheme),
      density: computed(() => api.density),
      ready: computed(() => api.ready),
    });
  return {
    /** Всё сразу: тема, плотность, готовность, уведомления. */
    useMG: (): UseMG => ({ ...r(), setTheme, setDensity, toast }),
    /** Только то, что нужно переключателю темы. */
    useTheme: () => ({ theme: r().theme, resolvedTheme: r().resolvedTheme, setTheme }),
    useDensity: () => ({ density: r().density, setDensity }),
    useToast: () => ({ toast }),
  };
}

/** Миксин для Options API без глобального `$mg`: `mgTheme`, `mgSetTheme()`, `mgToast()`. */
export function createMixin(api: MGApi) {
  return {
    computed: {
      mgTheme(): ThemePreference { return api.theme; },
      mgResolvedTheme(): ResolvedTheme { return api.resolvedTheme; },
      mgDensity(): Density { return api.density; },
      mgReady(): boolean { return api.ready; },
    },
    methods: {
      mgSetTheme(t: ThemePreference): void { setTheme(t); },
      mgSetDensity(d: Density): void { setDensity(d); },
      mgToast(o: ToastOptions): Promise<ToastHandle> { return toast(o); },
    },
  };
}

/* ---------------------------------------------------------------- компоненты */

export const MgIcon = {
  name: 'MgIcon',
  functional: true,
  props: { name: { type: String, required: true } },
  render(h: CreateElement, ctx: RenderContext<{ name: IconName }>): VNode {
    return h(
      'svg',
      {
        ...ctx.data,
        staticClass: ['mg-ic', ctx.data.staticClass].filter(Boolean).join(' '),
        attrs: { ...ctx.data.attrs, 'aria-hidden': 'true' },
      },
      [h('use', { attrs: { href: `#i-${ctx.props.name}` } })],
    );
  },
};

export const MgLogo = {
  name: 'MgLogo',
  functional: true,
  props: {
    variant: { type: String, default: 'horizontal' },
    /** Высота в пикселях. По умолчанию из `--mg-logo-h` (24 px). */
    height: Number,
    /** Подпись для скринридера. Без неё логотип считается декоративным. */
    title: String,
  },
  render(h: CreateElement, ctx: RenderContext<{ variant: LogoVariant; height?: number; title?: string }>): VNode {
    const { variant, height, title } = ctx.props;
    const a = logoAttrs(variant, { height, title });
    return h('svg', {
      ...ctx.data,
      staticClass: [a.className, ctx.data.staticClass].filter(Boolean).join(' '),
      style: [height ? { '--mg-logo-h': `${height}px` } : null, ctx.data.style, ctx.data.staticStyle] as never,
      attrs: {
        ...ctx.data.attrs,
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: LOGO_PATHS[variant].viewBox,
        fill: 'currentColor',
        focusable: 'false',
        ...(a.role ? { role: a.role, 'aria-label': a.ariaLabel } : { 'aria-hidden': 'true' }),
      },
      domProps: { innerHTML: a.inner },
    });
  },
};

/** SVG-спрайт иконок. Кладётся один раз в корень приложения. */
export const MgSprite = {
  name: 'MgSprite',
  functional: true,
  render(h: CreateElement): VNode {
    return h('svg', {
      attrs: { width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' },
      style: { position: 'absolute' },
      domProps: { innerHTML: SPRITE },
    });
  },
};

export interface MgSelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface MgSelectVm {
  value: string | number | null;
  options: MgSelectOption[];
  placeholder: string;
  searchable: boolean;
  searchPlaceholder?: string;
  disabled: boolean;
  id?: string;
  $refs: { host: HTMLElement };
  $emit(event: string, ...args: unknown[]): void;
  select: HTMLSelectElement | null;
  fill(): void;
  push(): void;
}

/**
 * Выбор из списка с `v-model`. Обычный `<select data-mg="select">` Vue не отслеживает:
 * кит переносит его в свою обёртку. Этот компонент создаёт список сам и держит его в синхроне.
 *
 *   <mg-select v-model="area" :options="areas" placeholder="Выберите участок" searchable />
 */
export const MgSelect = {
  name: 'MgSelect',
  model: { prop: 'value', event: 'input' },
  props: {
    value: { type: [String, Number], default: null },
    options: { type: Array, default: () => [] },
    placeholder: { type: String, default: 'Выберите…' },
    searchable: Boolean,
    searchPlaceholder: String,
    disabled: Boolean,
    id: String,
  },
  watch: {
    options: { deep: true, handler(this: MgSelectVm) { this.fill(); } },
    value(this: MgSelectVm) { this.push(); },
    disabled(this: MgSelectVm, d: boolean) {
      const btn = this.$refs.host.querySelector<HTMLButtonElement>('.mg-select-btn');
      if (this.select) this.select.disabled = d;
      if (btn) btn.disabled = d;
    },
  },
  created(this: MgSelectVm) {
    this.select = null;
  },
  mounted(this: MgSelectVm) {
    const el = this.$refs.host;
    const select = document.createElement('select');
    this.select = select;
    select.setAttribute('data-mg', 'select');
    select.dataset.placeholder = this.placeholder;
    if (this.searchable) select.setAttribute('data-searchable', '');
    if (this.searchPlaceholder) select.dataset.searchPlaceholder = this.searchPlaceholder;
    if (this.id) select.id = this.id;
    select.disabled = this.disabled;
    el.appendChild(select);
    this.fill();
    select.addEventListener('change', () => {
      const raw = select.value;
      const found = this.options.find((o) => String(o.value) === raw);
      const next = found ? found.value : raw;
      if (next !== this.value) {
        this.$emit('input', next);
        this.$emit('change', next);
      }
    });
    void loadMG().then((MG) => MG.init(el));
  },
  methods: {
    fill(this: MgSelectVm) {
      const select = this.select;
      if (!select) return;
      select.textContent = '';
      const empty = new Option(this.placeholder, '', true, this.value === null);
      empty.disabled = true;
      select.add(empty);
      for (const o of this.options) {
        const opt = new Option(o.label, String(o.value));
        opt.disabled = !!o.disabled;
        select.add(opt);
      }
      select.value = this.value === null ? '' : String(this.value);
      select.dispatchEvent(new Event('mg:resync'));
    },
    push(this: MgSelectVm) {
      const select = this.select;
      if (!select) return;
      const v = this.value === null ? '' : String(this.value);
      if (select.value !== v) {
        select.value = v;
        select.dispatchEvent(new Event('change'));
      }
    },
  },
  render(this: unknown, h: CreateElement): VNode {
    return h('div', { ref: 'host' });
  },
};

/* -------------------------------------------------------------------- плагин */

export interface MGPluginOptions extends MGStartOptions {
  /** Зарегистрировать MgIcon, MgLogo, MgSprite и MgSelect глобально. По умолчанию true. */
  components?: boolean;
}

export function createPlugin(api: MGApi): PluginObject<MGPluginOptions> {
  return {
    install(Vue: VueConstructor, options: MGPluginOptions = {}) {
      const { components = true, ...start } = options;
      if (components) {
        Vue.component('MgIcon', MgIcon);
        Vue.component('MgLogo', MgLogo);
        Vue.component('MgSprite', MgSprite);
        Vue.component('MgSelect', MgSelect);
      }
      Vue.prototype.$mg = api;
      // на сервере (Nuxt 2, SSR) startMG ничего не делает
      startMG(start);
    },
  };
}

declare module 'vue/types/vue' {
  interface Vue {
    $mg: MGApi;
  }
}
