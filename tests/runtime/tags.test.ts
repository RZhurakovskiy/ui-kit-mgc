import { describe, expect, it } from 'vitest';
import { mount, spy } from '../helpers';

describe('tags', () => {
  it('добавляет метку по Enter и не берёт дубль', async () => {
    const host = await mount(`
      <div class="mg-tags" data-mg="tags" data-max="3">
        <input type="hidden" value="срочно">
        <input class="mg-tags__input">
      </div>`);
    const root = host.querySelector('.mg-tags')!;
    const events = spy(root, 'tags');
    const input = host.querySelector('.mg-tags__input') as HTMLInputElement;
    input.value = 'экспорт';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    input.value = 'срочно';
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    expect(host.querySelectorAll('.mg-tag')).toHaveLength(2);
    expect((host.querySelector('input[type="hidden"]') as HTMLInputElement).value).toBe('срочно,экспорт');
    expect(events.at(-1).tags).toEqual(['срочно', 'экспорт']);
  });
});
