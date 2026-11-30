import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

const html = `
<aside class="mg-sidebar" data-mg="sidebar" data-collapsed="false" data-persist="test-sb">
  <button type="button" data-sidebar-toggle aria-label="Свернуть меню">x</button>
  <a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Линии</span></a>
</aside>`;

describe('sidebar', () => {
  it('сворачивается и запоминает состояние', async () => {
    const host = await mount(html);
    const aside = host.querySelector('aside')!;
    const changes = spy(aside, 'collapse');
    click(host.querySelector('[data-sidebar-toggle]')!);
    expect(aside.dataset.collapsed).toBe('true');
    expect(host.querySelector('.mg-sidebar__item')!.getAttribute('data-tip')).toBe('Линии');
    expect(changes[0].collapsed).toBe(true);
    expect(localStorage.getItem('mg:sidebar-test-sb')).toBe('true');
  });

  it('раскрывает вложенную группу', async () => {
    const host = await mount(`
      <aside class="mg-sidebar" data-mg="sidebar" data-collapsed="false">
        <div class="mg-sidebar__branch">
          <button class="mg-sidebar__item" type="button" data-sidebar-sub><span class="mg-sidebar__text">Цех</span></button>
          <div class="mg-sidebar__sub"><a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Линии</span></a></div>
        </div>
      </aside>`);
    const btn = host.querySelector('[data-sidebar-sub]')!;
    click(btn);
    expect(host.querySelector('.mg-sidebar__branch')!.hasAttribute('data-open')).toBe(true);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
  });
});
