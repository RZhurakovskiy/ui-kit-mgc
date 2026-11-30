/* Чистые утилиты кита: работают и на сервере (SSR), и в браузере. */

export const esc = (s: unknown): string =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/** Иконка из SVG-спрайта (components/Sprite.tsx). */
export const ic = (name: string): string => `<svg class="mg-ic" aria-hidden="true"><use href="#i-${name}"/></svg>`;
