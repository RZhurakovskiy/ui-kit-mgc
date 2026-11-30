import { loadMG } from '@/kit/runtime/load';

/** Загружает рантайм кита и возвращает MG. */
export const mg = async (): Promise<any> => loadMG();

/** Кладёт разметку в body, инициализирует компоненты и возвращает корневой элемент. */
export async function mount(html: string): Promise<HTMLElement> {
  const MG = await mg();
  const host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  MG.init(host);
  return host;
}

export const key = (el: Element, k: string, init: KeyboardEventInit = {}) =>
  el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init }));

export const click = (el: Element) => el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

/** Подписка на mg:* событие: возвращает массив пойманных detail. */
export function spy(el: Element, name: string) {
  const calls: any[] = [];
  el.addEventListener(`mg:${name}`, (e) => calls.push((e as CustomEvent).detail));
  return calls;
}
