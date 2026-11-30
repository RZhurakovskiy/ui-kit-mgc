import { describe, expect, it } from 'vitest';
import { click, mount } from '../helpers';

describe('select', () => {
  it('показывает выбранный пункт и меняет значение по клику', async () => {
    const host = await mount(`
      <select data-mg="select">
        <option value="">Выберите</option>
        <option value="a">Линия А</option>
        <option value="b" selected>Линия Б</option>
      </select>`);
    const select = host.querySelector('select')!;
    const btn = host.querySelector('button')!;
    expect(btn.textContent).toContain('Линия Б');
    click(btn);
    const option = host.querySelector('[data-value="a"]')!;
    click(option);
    expect(select.value).toBe('a');
    expect(btn.textContent).toContain('Линия А');
  });
});
