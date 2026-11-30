import { describe, expect, it } from 'vitest';
import { click, mount } from '../helpers';

const html = `<div data-mg="table datatable" data-page-size="2">
  <input data-table-filter aria-label="Фильтр">
  <table class="mg-table"><thead><tr><th data-sort="text">Линия</th></tr></thead><tbody>
    <tr><td>Альфа</td></tr><tr><td>Бета</td></tr><tr><td>Гамма</td></tr>
  </tbody></table>
  <span data-table-range></span>
  <button type="button" data-table-prev>Назад</button>
  <button type="button" data-table-next>Дальше</button>
</div>`;

describe('datatable', () => {
  it('листает страницы и фильтрует строки', async () => {
    const host = await mount(html);
    const rows = () => [...host.querySelectorAll('tbody tr')] as HTMLTableRowElement[];
    expect(rows().filter((r) => !r.hidden).map((r) => r.textContent)).toEqual(['Альфа', 'Бета']);
    expect(host.querySelector('[data-table-range]')!.textContent).toBe('1–2 из 3');
    click(host.querySelector('[data-table-next]')!);
    expect(rows().filter((r) => !r.hidden).map((r) => r.textContent)).toEqual(['Гамма']);
    const filter = host.querySelector('input')!;
    filter.value = 'аль';
    filter.dispatchEvent(new Event('input', { bubbles: true }));
    expect(rows().filter((r) => !r.hidden).map((r) => r.textContent)).toEqual(['Альфа']);
    expect(host.querySelector('[data-table-range]')!.textContent).toBe('1–1 из 1');
  });
});
