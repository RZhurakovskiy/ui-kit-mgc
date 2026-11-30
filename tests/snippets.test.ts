import { describe, expect, it } from 'vitest';
import { DOCS } from '@/registry';
import { renderPage } from '@/registry/render';
import { toJsx, usageSection } from '@/registry/snippets';

describe('toJsx', () => {
  it('переименовывает class и for и закрывает input', () => {
    const jsx = toJsx('<label for="a" class="mg-label">Имя</label><input class="mg-input" disabled>');
    expect(jsx).toContain('htmlFor="a"');
    expect(jsx).toContain('className="mg-label"');
    expect(jsx).toContain('className="mg-input"');
    expect(jsx).toContain('disabled />');
  });

  it('переводит style в объект', () => {
    expect(toJsx('<div style="font-size: 12px; margin-top: 4px"></div>')).toContain("style={{ fontSize: '12px', marginTop: '4px' }}");
  });
});

describe('использование на страницах', () => {
  it('у каждого компонента есть четыре вкладки', () => {
    const pages = DOCS.pages.filter((p) => p.type === 'component');
    expect(pages.length).toBeGreaterThan(40);
    for (const page of pages) {
      const html = renderPage(page);
      expect(html, page.id).toContain('data-usage-tab="html"');
      expect(html, page.id).toContain('data-usage-tab="react"');
      expect(html, page.id).toContain('data-usage-tab="vue3"');
      expect(html, page.id).toContain('data-usage-tab="vue2"');
    }
  });

  it('событие из API попадает в React-сниппет', () => {
    const html = usageSection({
      usage: '<div data-mg="tabs"></div>',
      api: [['mg:change', 'событие', 'вкладка сменилась']],
    });
    expect(html).toContain('useMGEvent');
    expect(html).toContain('mg:change');
    expect(html).toContain('onChange');
  });
});
