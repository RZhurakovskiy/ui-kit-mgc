import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('togglegroup', () => {
  it('держит одну кнопку и несколько, если разрешено', async () => {
    const host = await mount(`<div>
      <div class="mg-togglegroup" data-mg="togglegroup" id="one">
        <button class="mg-toggle" type="button" data-value="a" aria-pressed="true">А</button>
        <button class="mg-toggle" type="button" data-value="b">Б</button>
      </div>
      <div class="mg-togglegroup" data-mg="togglegroup" data-multiple id="many">
        <button class="mg-toggle" type="button" data-value="1">1</button>
        <button class="mg-toggle" type="button" data-value="2">2</button>
      </div>
    </div>`);
    const one = host.querySelector('#one')!;
    const picked = spy(one, 'change');
    click(one.querySelector('[data-value="b"]')!);
    expect(one.querySelector('[data-value="a"]')!.getAttribute('aria-pressed')).toBe('false');
    expect(one.querySelector('[data-value="b"]')!.getAttribute('aria-pressed')).toBe('true');
    expect(picked.at(-1).value).toBe('b');

    const many = host.querySelector('#many')!;
    click(many.querySelector('[data-value="1"]')!);
    click(many.querySelector('[data-value="2"]')!);
    expect(many.querySelector('[data-value="1"]')!.getAttribute('aria-pressed')).toBe('true');
    expect(many.querySelector('[data-value="2"]')!.getAttribute('aria-pressed')).toBe('true');
  });
});
