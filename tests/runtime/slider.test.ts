import { describe, expect, it } from 'vitest';
import { mount } from '../helpers';

describe('slider', () => {
  it('заполняет дорожку и пишет значение в output', async () => {
    const host = await mount(`
      <input data-mg="slider" type="range" min="0" max="100" value="25" data-output="#out" data-unit="%">
      <output id="out"></output>`);
    const input = host.querySelector('input')!;
    expect(input.style.getPropertyValue('--fill')).toBe('25%');
    expect(host.querySelector('#out')!.textContent).toBe('25%');
    input.value = '50';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(input.style.getPropertyValue('--fill')).toBe('50%');
  });
});
