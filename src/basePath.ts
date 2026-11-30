/** Префикс сайта. Пустой на Vercel и в dev, `/ui-kit-mgc` в сборке GitHub Pages. */
export function siteBase(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH || '';
}

/** Дописывает префикс к настоящим ссылкам `<a href="/...">`. Примеры кода в тексте не трогает. */
export function withBase(html: string): string {
  const base = siteBase();
  if (!base) return html;
  return html.replace(/<a\b([^>]*?)href="(\/(?!\/)[^"]*)"/gi, (_full, pre: string, path: string) => {
    return `<a${pre}href="${base}${slash(path)}"`;
  });
}

function slash(path: string): string {
  const cut = path.search(/[?#]/);
  const end = cut === -1 ? path.length : cut;
  let pathname = path.slice(0, end);
  const rest = path.slice(end);
  if (pathname !== '/' && !pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) pathname += '/';
  return pathname + rest;
}
