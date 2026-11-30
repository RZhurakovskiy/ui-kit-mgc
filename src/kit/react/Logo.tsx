import type { CSSProperties, SVGProps } from 'react';
import { logoAttrs, type LogoVariant } from '../logo/logo';

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, 'viewBox' | 'children' | 'ref'> {
  /** Вариант логотипа. По умолчанию `horizontal`. */
  variant?: LogoVariant;
  /** Высота в пикселях. Без неё работает `--mg-logo-h` (24 px). */
  height?: number;
  /** Подпись для скринридера. Без неё логотип декоративный. */
  title?: string;
}

/** Логотип MGC GROUP. Цвет берёт из `color`: `text-*`, `style={{ color }}` или класс `mg-logo--brand`. */
export function Logo({ variant = 'horizontal', height, title, className, style, ...rest }: LogoProps) {
  const a = logoAttrs(variant, { className, height, title });
  const css: CSSProperties | undefined = height ? { ...style, ['--mg-logo-h' as string]: `${height}px` } : style;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={a.viewBox}
      fill="currentColor"
      focusable="false"
      className={a.className}
      style={css}
      role={a.role}
      aria-label={a.ariaLabel}
      aria-hidden={a.ariaHidden === 'true' ? true : undefined}
      dangerouslySetInnerHTML={{ __html: a.inner }}
      {...rest}
    />
  );
}
