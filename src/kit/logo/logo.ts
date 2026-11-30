import { LOGO_PATHS, type LogoVariant } from './paths';

export { LOGO_PATHS };
export type { LogoVariant };

export const LOGO_VARIANTS: LogoVariant[] = ['horizontal', 'vertical', 'mark', 'mgc-horizontal', 'mgc-vertical'];

/** Минимальная высота в пикселях. Для горизонтальных и знака значения из брендбука, для вертикальных рекомендация кита. */
export const LOGO_MIN_HEIGHT: Record<LogoVariant, number> = {
  horizontal: 20,
  'mgc-horizontal': 20,
  vertical: 32,
  'mgc-vertical': 32,
  mark: 16,
};

export interface LogoSvgOptions {
  /** Высота в пикселях. По умолчанию берётся из `--mg-logo-h` (24 px). */
  height?: number;
  /** Дополнительные классы, например `mg-logo--brand`. */
  className?: string;
  /** Подпись для скринридера. Если не задана, логотип считается декоративным. */
  title?: string;
}

/** Атрибуты `<svg>` без разметки контуров. Общая часть для React, Vue и строкового вывода. */
export function logoAttrs(variant: LogoVariant, o: LogoSvgOptions = {}) {
  const p = LOGO_PATHS[variant];
  return {
    viewBox: p.viewBox,
    className: o.className ? `mg-logo ${o.className}` : 'mg-logo',
    style: o.height ? `--mg-logo-h:${o.height}px` : undefined,
    role: o.title ? 'img' : undefined,
    ariaLabel: o.title,
    ariaHidden: o.title ? undefined : 'true',
    inner: p.inner,
  };
}

/** Готовая SVG-строка. Безопасна для SSR и для вставки в разметку документации. */
export function logoSvg(variant: LogoVariant, o: LogoSvgOptions = {}): string {
  const a = logoAttrs(variant, o);
  const attrs = [
    `class="${a.className}"`,
    `viewBox="${a.viewBox}"`,
    'fill="currentColor"',
    'focusable="false"',
    a.style ? `style="${a.style}"` : '',
    a.role ? `role="${a.role}" aria-label="${a.ariaLabel}"` : 'aria-hidden="true"',
  ]
    .filter(Boolean)
    .join(' ');
  return `<svg xmlns="http://www.w3.org/2000/svg" ${attrs}>${a.inner}</svg>`;
}
