import { describe, expect, it } from 'vitest';
import { mount, spy } from '../helpers';

describe('pin', () => {
  it('собирает код и шлёт mg:complete, когда ячейки заполнены', async () => {
    const host = await mount(`<div class="mg-pin" data-mg="pin" data-length="4"><input type="hidden" name="pin"></div>`);
    const root = host.querySelector('.mg-pin')!;
    const done = spy(root, 'complete');
    const cells = host.querySelectorAll('input:not([type="hidden"])') as NodeListOf<HTMLInputElement>;
    expect(cells).toHaveLength(4);
    '4821'.split('').forEach((ch, i) => {
      cells[i].value = ch;
      cells[i].dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect((host.querySelector('input[type="hidden"]') as HTMLInputElement).value).toBe('4821');
    expect(done[0].value).toBe('4821');
  });
});
