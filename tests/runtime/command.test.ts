import { describe, expect, it } from 'vitest';
import { mount, spy } from '../helpers';

describe('command', () => {
  it('фильтрует команды и запускает выбранную', async () => {
    const host = await mount(`
      <dialog class="mg-dialog mg-command" data-mg="command" open>
        <div class="mg-command__search"><input></div>
        <div class="mg-command__list">
          <button class="mg-command__item" type="button" data-value="lines">Линии</button>
          <button class="mg-command__item" type="button" data-value="stock" data-keywords="склад">Склад</button>
        </div>
      </dialog>`);
    const dlg = host.querySelector('dialog')!;
    const ran = spy(dlg, 'command');
    const input = host.querySelector('input')!;
    input.value = 'склад';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    const items = host.querySelectorAll('.mg-command__item');
    expect((items[0] as HTMLElement).hidden).toBe(true);
    expect((items[1] as HTMLElement).hidden).toBe(false);
    items[1].dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(ran[0].value).toBe('stock');
    expect(dlg.hasAttribute('open')).toBe(false);
  });
});
