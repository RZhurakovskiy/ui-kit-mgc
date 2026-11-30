import { describe, expect, it } from 'vitest';
import { click, mount, spy } from '../helpers';

describe('toggle', () => {
  it('залипает и отпускается', async () => {
    const host = await mount(`<button class="mg-toggle" type="button" data-mg="toggle">Только аварии</button>`);
    const btn = host.querySelector('button')!;
    const changes = spy(btn, 'change');
    click(btn);
    expect(btn.getAttribute('aria-pressed')).toBe('true');
    click(btn);
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect(changes.map((d) => d.pressed)).toEqual([true, false]);
  });
});
