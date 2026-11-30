import { describe, expect, it } from 'vitest';
import { click, mount } from '../helpers';

describe('popover', () => {
  it('открывает панель по кнопке', async () => {
    const host = await mount(`
      <div data-mg="popover">
        <button type="button">Подробнее</button>
        <div class="mg-popover">Текст</div>
      </div>`);
    click(host.querySelector('button')!);
    expect(host.querySelector('.mg-popover')!.hasAttribute('data-popover-open')).toBe(true);
    expect(host.querySelector('button')!.getAttribute('aria-expanded')).toBe('true');
  });
});
