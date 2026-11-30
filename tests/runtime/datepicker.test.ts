import { describe, expect, it } from 'vitest';
import { key, mount, spy } from '../helpers';

describe('datepicker', () => {
  it('показывает дату по-русски и меняет её кликом', async () => {
    const host = await mount(`
      <div data-mg="datepicker">
        <input data-value="2026-11-30">
        <div class="mg-calendar" popover></div>
      </div>`);
    const root = host.querySelector('[data-mg="datepicker"]')!;
    const dates = spy(root, 'date');
    const input = host.querySelector('input')!;
    expect(input.value).toBe('30.11.2026');
    key(input, 'ArrowDown');
    const day = host.querySelector('[data-date="2026-11-02"]')!;
    day.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(input.value).toBe('02.11.2026');
    expect(dates[0].start).toBe('2026-11-02');
  });
});
