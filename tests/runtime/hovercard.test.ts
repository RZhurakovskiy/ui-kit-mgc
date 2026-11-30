import { describe, expect, it } from 'vitest';
import { mount } from '../helpers';

describe('hovercard', () => {
  it('открывает карточку после наведения', async () => {
    const host = await mount(`
      <span data-mg="hovercard" data-delay="0">
        <button type="button" data-hovercard-trigger>Иван Петров</button>
        <div class="mg-hovercard">Мастер смены</div>
      </span>`);
    host.querySelector('button')!.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true, pointerType: 'mouse' }));
    await new Promise((r) => setTimeout(r, 20));
    expect(host.querySelector('.mg-hovercard')!.hasAttribute('data-popover-open')).toBe(true);
  });
});
