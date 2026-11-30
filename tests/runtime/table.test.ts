import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('table', () => {
  it('сортирует строки и считает выбранные', async () => {
    const host = await mount(`
      <div data-mg="table">
        <span data-selected-count></span>
        <table>
          <thead><tr><th><input type="checkbox" data-select-all></th><th data-sort="text">Имя</th></tr></thead>
          <tbody>
            <tr><td><input type="checkbox" data-select-row></td><td>Бета</td></tr>
            <tr><td><input type="checkbox" data-select-row></td><td>Альфа</td></tr>
          </tbody>
        </table>
      </div>`);
    const root = host.querySelector('[data-mg="table"]')!;
    const selected = spy(root, 'selection');
    click(host.querySelector('th button')!);
    expect(host.querySelector('tbody tr td:last-child')!.textContent).toBe('Альфа');
    const row = host.querySelector('[data-select-row]') as HTMLInputElement;
    row.checked = true;
    row.dispatchEvent(new Event('change', { bubbles: true }));
    expect(host.querySelector('[data-selected-count]')!.textContent).toBe('Выбрано: 1');
    expect(selected.at(-1).count).toBe(1);
  });
});
