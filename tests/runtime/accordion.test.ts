import { describe, expect, it } from 'vitest';
import { click, mount } from '../helpers';

const html = `
<div class="mg-acc" data-mg="accordion" data-single>
  <div class="mg-acc__item"><button class="mg-acc__trigger" type="button">А</button><div class="mg-acc__panel">1</div></div>
  <div class="mg-acc__item"><button class="mg-acc__trigger" type="button">Б</button><div class="mg-acc__panel">2</div></div>
</div>`;

describe('accordion', () => {
  it('раскрывает пункт и закрывает соседний в режиме data-single', async () => {
    const host = await mount(html);
    const btns = host.querySelectorAll('.mg-acc__trigger');
    click(btns[0]);
    expect(btns[0].getAttribute('aria-expanded')).toBe('true');
    click(btns[1]);
    expect(btns[1].getAttribute('aria-expanded')).toBe('true');
    expect(btns[0].getAttribute('aria-expanded')).toBe('false');
  });
});
