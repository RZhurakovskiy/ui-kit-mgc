import { afterEach, describe, expect, it } from 'vitest';
import { withBase } from '@/basePath';

describe('префикс GitHub Pages', () => {
  afterEach(() => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
  });

  it('на обычной сборке ссылки не меняет', () => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    expect(withBase('<a href="/docs/tokens">Токены</a>')).toBe('<a href="/docs/tokens">Токены</a>');
  });

  it('дописывает имя репозитория только у тегов ссылок', () => {
    process.env.NEXT_PUBLIC_BASE_PATH = '/ui-kit-mgc';
    const html = '<a class="mg-btn" href="/docs/tokens">Токены</a><code>href="/docs/tokens"</code>';
    expect(withBase(html)).toBe('<a class="mg-btn" href="/ui-kit-mgc/docs/tokens/">Токены</a><code>href="/docs/tokens"</code>');
  });
});
