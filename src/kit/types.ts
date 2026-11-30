/* Публичные типы кита MGC Glass. */

/** Выбор пользователя. «system» следует за настройкой ОС. */
export type ThemePreference = 'system' | 'light' | 'dark';

/** Итог, который лежит в `<html data-theme>`. */
export type ResolvedTheme = 'light' | 'dark';

export type Density = 'comfortable' | 'compact' | 'terminal';

export type Tone = 'ok' | 'warn' | 'err' | 'info' | 'neutral';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: Tone;
  /** Миллисекунды. 0 — не закрывать автоматически. По умолчанию 5000. */
  duration?: number;
  action?: { label: string; onClick?: () => void };
}

export interface ToastHandle {
  close: () => void;
}

export type IconName =
  | 'plus' | 'minus' | 'x' | 'check' | 'chevron-down' | 'chevron-up' | 'chevron-right' | 'chevron-left'
  | 'chevrons-up-down' | 'arrow-right' | 'arrow-up' | 'arrow-down' | 'search' | 'sliders' | 'bell' | 'user'
  | 'calendar' | 'clock' | 'info' | 'alert-triangle' | 'alert-circle' | 'check-circle' | 'x-circle' | 'more'
  | 'copy' | 'sun' | 'monitor' | 'moon' | 'command' | 'menu' | 'trash' | 'edit' | 'download' | 'upload'
  | 'home' | 'wrench' | 'factory' | 'gauge' | 'layers' | 'filter' | 'panel-left' | 'clipboard' | 'grid'
  | 'external' | 'play' | 'zap' | 'code' | 'eye' | 'lock' | 'pause' | 'inbox';

/** Подмножество поведения кита, доступное из TypeScript. */
export interface MGRuntime {
  /** Подключает поведение ко всем `[data-mg]` внутри root. Повторный вызов безопасен. */
  init(root?: ParentNode): void;
  toast(options: ToastOptions): ToastHandle;
  dialog: {
    open(target: string | HTMLDialogElement): HTMLDialogElement | null;
    close(target: string | HTMLDialogElement): void;
  };
  theme: {
    list: ThemePreference[];
    get(): ThemePreference;
    resolved(): ResolvedTheme;
    set(name: ThemePreference): void;
  };
  density: {
    list: Density[];
    get(): Density;
    set(name: Density): void;
  };
}

/** События кита. Все всплывают и имеют префикс `mg:`. */
export interface MGEventMap {
  'mg:theme': CustomEvent<{ theme: ThemePreference; resolved: ResolvedTheme }>;
  'mg:density': CustomEvent<{ density: Density }>;
  'mg:change': CustomEvent<{ index: number; tab: HTMLElement }>;
  'mg:select': CustomEvent<{ value: string; item: HTMLElement }>;
  'mg:selection': CustomEvent<{ count: number }>;
  'mg:collapse': CustomEvent<{ collapsed: boolean }>;
  'mg:toggle': CustomEvent<{ open: boolean }>;
  'mg:tags': CustomEvent<{ tags: string[] }>;
  'mg:pin': CustomEvent<{ value: string }>;
  'mg:complete': CustomEvent<{ value: string }>;
  'mg:date': CustomEvent<{ start: string | null; end: string | null }>;
  'mg:files': CustomEvent<{ files: File[] }>;
  'mg:reject': CustomEvent<{ rejected: { file: File; error: string }[] }>;
  'mg:command': CustomEvent<{ value: string; item: HTMLElement }>;
}

declare global {
  interface Window {
    MG?: MGRuntime;
  }
  interface DocumentEventMap extends MGEventMap {}
  interface HTMLElementEventMap extends MGEventMap {}
}
