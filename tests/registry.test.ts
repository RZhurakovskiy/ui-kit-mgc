import { describe, expect, it } from 'vitest';
import { DOCS } from '@/registry';

describe('реестр', () => {
  it('в меню одно введение и оно на главной', () => {
    const intros = DOCS.pages.filter((p) => p.title === 'Введение');
    expect(intros.map((p) => p.route)).toEqual(['/']);
  });

  it('смена адреса не оставляет вторую копию страницы', () => {
    const intro = DOCS.byRoute('/')!;
    DOCS.add({ ...intro, route: '/docs/introduction' });
    DOCS.add({ ...intro, route: '/' });
    expect(DOCS.pages.filter((p) => p.id === 'intro')).toHaveLength(1);
    expect(DOCS.byRoute('/docs/introduction')).toBeUndefined();
    expect(DOCS.byRoute('/')?.title).toBe('Введение');
  });
});
