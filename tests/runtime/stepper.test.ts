import { describe, expect, it } from 'vitest';
import { click, mount } from '../helpers';

describe('stepper', () => {
  it('шагает в пределах min и max', async () => {
    const host = await mount(`
      <div data-mg="stepper">
        <button type="button" data-step="-1">−</button>
        <input value="1" min="0" max="2" step="1">
        <button type="button" data-step="1">+</button>
      </div>`);
    const input = host.querySelector('input')!;
    const [minus, plus] = host.querySelectorAll('button');
    click(plus);
    expect(input.value).toBe('2');
    click(plus);
    expect(input.value).toBe('2');
    click(minus);
    expect(input.value).toBe('1');
  });
});
