import { describe, expect, it } from 'vitest';
import { mount } from '../helpers';

describe('textarea', () => {
  it('пишет счётчик и помечает превышение мягкого лимита', async () => {
    const host = await mount(`
      <div class="mg-field" data-mg="textarea">
        <textarea class="mg-input" data-max="4">аб</textarea>
        <span class="mg-counter" data-counter></span>
      </div>`);
    const ta = host.querySelector('textarea')!;
    expect(host.querySelector('[data-counter]')!.textContent).toBe('2 / 4');
    ta.value = 'слишком';
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    expect(ta.getAttribute('aria-invalid')).toBe('true');
    expect(host.querySelector('[data-counter]')!.hasAttribute('data-over')).toBe(true);
  });
});
