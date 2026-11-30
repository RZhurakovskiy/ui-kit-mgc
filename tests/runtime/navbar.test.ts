import { describe, expect, it } from 'vitest';
import { click, key, mount } from '../helpers';

const html = `
<header class="mg-navbar" data-mg="navbar">
  <nav>
    <div class="mg-navbar__item" data-navbar-menu>
      <button type="button">Производство</button>
      <div class="mg-navbar__panel"><a href="#lines">Линии</a><a href="#orders">Заказы</a></div>
    </div>
  </nav>
  <button type="button" data-navbar-open>Меню</button>
  <dialog class="mg-navbar__drawer"><a href="#lines">Линии</a></dialog>
</header>`;

describe('navbar', () => {
  it('открывает выпадающий раздел', async () => {
    const host = await mount(html);
    const btn = host.querySelector('[data-navbar-menu] button')!;
    click(btn);
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(host.querySelector('.mg-navbar__panel')!.hasAttribute('data-popover-open')).toBe(true);
  });

  it('стрелка вниз открывает панель', async () => {
    const host = await mount(html);
    key(host.querySelector('[data-navbar-menu] button')!, 'ArrowDown');
    expect(host.querySelector('.mg-navbar__panel')!.hasAttribute('data-popover-open')).toBe(true);
  });

  it('кнопка меню открывает боковую панель', async () => {
    const host = await mount(html);
    click(host.querySelector('[data-navbar-open]')!);
    expect(host.querySelector('dialog')!.hasAttribute('open')).toBe(true);
  });
});
