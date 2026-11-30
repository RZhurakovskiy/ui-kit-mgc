import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('combobox', () => {
  it('фильтрует список и выбирает вариант', async () => {
    const host = await mount(`
      <div class="mg-combobox" data-mg="combobox">
        <input>
        <div class="mg-listbox-pop"><div role="listbox">
          <div class="mg-menu-item" role="option" data-value="kl-22">КЛ-22</div>
          <div class="mg-menu-item" role="option" data-value="sklad">Склад</div>
        </div></div>
      </div>`);
    const root = host.querySelector('[data-mg="combobox"]')!;
    const chosen = spy(root, 'select');
    const input = host.querySelector('input')!;
    input.value = 'скл';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    const options = host.querySelectorAll('[role="option"]');
    expect((options[0] as HTMLElement).hidden).toBe(true);
    expect((options[1] as HTMLElement).hidden).toBe(false);
    click(options[1]);
    expect(input.value).toBe('Склад');
    expect(chosen[0].value).toBe('sklad');
  });
});
