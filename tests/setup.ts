/* Окружение jsdom: в нём нет Popover API, showModal у dialog, matchMedia, ResizeObserver.
   Здесь минимальные заглушки с тем же поведением, которое использует рантайм кита. */
import { afterEach } from 'vitest';

const proto = HTMLElement.prototype as any;
const OPEN = 'data-popover-open';

const fireToggle = (el: HTMLElement, newState: 'open' | 'closed') => {
  const ev: any = new Event('toggle');
  ev.newState = newState;
  el.dispatchEvent(ev);
};
proto.showPopover = function () {
  if (this.hasAttribute(OPEN)) return;
  this.setAttribute(OPEN, '');
  fireToggle(this, 'open');
};
proto.hidePopover = function () {
  if (!this.hasAttribute(OPEN)) return;
  this.removeAttribute(OPEN);
  fireToggle(this, 'closed');
};
const nativeMatches = Element.prototype.matches;
Element.prototype.matches = function (sel: string) {
  if (sel === ':popover-open') return this.hasAttribute(OPEN);
  return nativeMatches.call(this, sel);
};

const dlg = HTMLDialogElement.prototype as any;
dlg.showModal = function () { this.setAttribute('open', ''); };
dlg.close = function (value?: string) {
  if (!this.hasAttribute('open')) return;
  this.removeAttribute('open');
  if (value !== undefined) this.returnValue = value;
  this.dispatchEvent(new Event('close'));
};

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({ matches: false, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
});
(globalThis as any).ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
(globalThis as any).IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
proto.scrollIntoView = function () {};

afterEach(() => {
  document.body.innerHTML = '';
  document.getElementById('mg-toaster')?.remove();
});
