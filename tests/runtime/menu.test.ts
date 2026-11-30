import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('menu', () => {
  it('открывается и сообщает выбранный пункт', async () => {
    const host = await mount(`
      <div data-mg="menu">
        <button type="button" data-menu-trigger>Действия</button>
        <div class="mg-menu">
          <button type="button" role="menuitem" data-value="edit">Править</button>
        </div>
      </div>`);
    const root = host.querySelector('[data-mg="menu"]')!;
    const chosen = spy(root, 'select');
    click(host.querySelector('[data-menu-trigger]')!);
    expect(host.querySelector('.mg-menu')!.hasAttribute('data-popover-open')).toBe(true);
    click(host.querySelector('[role="menuitem"]')!);
    expect(chosen[0].value).toBe('edit');
  });
});
