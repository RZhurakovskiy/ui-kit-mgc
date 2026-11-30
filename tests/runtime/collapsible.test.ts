import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('collapsible', () => {
  it('раскрывает блок и ставит aria-expanded', async () => {
    const host = await mount(`
      <div data-mg="collapsible">
        <button type="button" data-collapsible-trigger>Ещё</button>
        <div class="mg-collapse"><div>Текст</div></div>
      </div>`);
    const root = host.querySelector('[data-mg="collapsible"]')!;
    const events = spy(root, 'toggle');
    click(host.querySelector('button')!);
    expect(host.querySelector('button')!.getAttribute('aria-expanded')).toBe('true');
    expect(host.querySelector('.mg-collapse')!.hasAttribute('data-open')).toBe(true);
    expect(events[0].open).toBe(true);
  });
});
