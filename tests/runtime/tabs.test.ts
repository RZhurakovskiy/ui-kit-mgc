import { describe, expect, it } from 'vitest';
import { click, key, mount, spy } from '../helpers';

const html = `
<div data-mg="tabs">
  <div class="mg-tabs" role="tablist">
    <button role="tab" aria-controls="p1" aria-selected="true">Один</button>
    <button role="tab" aria-controls="p2">Два</button>
  </div>
  <div id="p1">А</div>
  <div id="p2" hidden>Б</div>
</div>`;

describe('tabs', () => {
  it('выбирает вкладку по клику и шлёт mg:change', async () => {
    const host = await mount(html);
    const root = host.querySelector('[data-mg="tabs"]')!;
    const changes = spy(root, 'change');
    const tabs = host.querySelectorAll('[role="tab"]');
    click(tabs[1]);
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('aria-selected')).toBe('false');
    expect((host.querySelector('#p2') as HTMLElement).hidden).toBe(false);
    expect(changes[0].index).toBe(1);
  });

  it('стрелка вправо переключает вкладку', async () => {
    const host = await mount(html);
    key(host.querySelector('[role="tab"]')!, 'ArrowRight');
    expect(host.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected')).toBe('true');
  });

  it('повторный MG.init не создаёт второй индикатор', async () => {
    const host = await mount(html);
    const MG = (window as any).MG;
    MG.init(host);
    expect(host.querySelectorAll('.mg-tabs__ind')).toHaveLength(1);
  });
});
