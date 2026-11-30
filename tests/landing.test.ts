import { describe, expect, it } from 'vitest';
import { DOCS } from '@/registry';

describe('стартовая страница', () => {
  it('стоит на / и не попадает в меню документации', () => {
    const page = DOCS.byRoute('/');
    expect(page?.id).toBe('landing');
    expect(page?.skipNav).toBe(true);
    expect(DOCS.byRoute('/docs/introduction')?.title).toBe('Введение');
  });

  it('собирает первый экран, смену и витрину', () => {
    const html = DOCS.byRoute('/')!.render();
    expect(html).toContain('class="ln-ch"');
    expect(html).toContain('КЛ-22');
    expect(html).toContain('id="shift"');
    expect(html).toContain('data-dock');
    expect(html).not.toContain('showcase');
  });
});
