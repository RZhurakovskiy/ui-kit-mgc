// @ts-nocheck
/* Перенос js/core.js: поведение кита (классы компонентов). Подключается только на клиенте. */
/* ==========================================================================
   MGC Glass · core.js
   Базовый класс компонента, автоинициализация, позиционирование, тема, утилиты.
   Классический скрипт (не ES-module) — работает по file://.
   ========================================================================== */
(function () {
  'use strict';
  const MG = (window.MG = window.MG || {});
  // повторное выполнение файла (HMR, двойная загрузка) не должно удваивать глобальные слушатели
  MG.loaded = MG.loaded || {};
  if (MG.loaded.core) return;
  MG.loaded.core = true;

  /* ---------- утилиты ---------- */
  MG.$ = (s, r = document) => r.querySelector(s);
  MG.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  let seq = 0;
  MG.uid = (p = 'mg') => `${p}-${++seq}`;
  MG.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  MG.ic = (name) => `<svg class="mg-ic" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  MG.store = {
    get(k, d) { try { const v = localStorage.getItem('mg:' + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('mg:' + k, v); } catch (e) { /* file:// в части браузеров */ } },
  };
  MG.debounce = (fn, ms = 120) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  MG.raf = (fn) => { let q = false; return (...a) => { if (q) return; q = true; requestAnimationFrame(() => { q = false; fn(...a); }); }; };

  /* ---------- базовый класс ---------- */
  class Component {
    /** @param {HTMLElement} el корневой элемент  @param {object} opts параметры */
    constructor(el, opts = {}) {
      this.el = el;
      this.opts = opts;
      this.init();
    }
    init() {}
    destroy() {}
    emit(name, detail = {}) {
      return this.el.dispatchEvent(new CustomEvent('mg:' + name, { bubbles: true, detail }));
    }
    static register(name) { MG.components[name] = this; return this; }
  }
  MG.Component = Component;
  MG.components = {};

  /** Инициализирует все [data-mg="имя"] внутри root. Повторный вызов безопасен. */
  MG.init = (root = document) => {
    const nodes = root.matches && root.matches('[data-mg]') ? [root, ...root.querySelectorAll('[data-mg]')] : root.querySelectorAll('[data-mg]');
    nodes.forEach((el) => {
      el.dataset.mg.split(/\s+/).forEach((name) => {
        const C = MG.components[name];
        if (!C) return;
        el.__mg = el.__mg || {};
        if (el.__mg[name]) return;
        el.__mg[name] = new C(el);
      });
    });
  };

  /* ---------- позиционирование всплывающих слоёв ---------- */
  MG.place = (anchor, el, { side = 'bottom', align = 'start', gap = 8, matchWidth = false } = {}) => {
    const a = anchor.getBoundingClientRect();
    if (matchWidth) el.style.minWidth = a.width + 'px';
    const w = el.offsetWidth, h = el.offsetHeight, vw = innerWidth, vh = innerHeight, pad = 8;
    let s = side;
    if (s === 'bottom' && a.bottom + gap + h > vh - pad && a.top - gap - h > pad) s = 'top';
    else if (s === 'top' && a.top - gap - h < pad && a.bottom + gap + h < vh - pad) s = 'bottom';
    let top, left;
    if (s === 'left' || s === 'right') {
      left = s === 'right' ? a.right + gap : a.left - gap - w;
      top = a.top + a.height / 2 - h / 2;
    } else {
      top = s === 'bottom' ? a.bottom + gap : a.top - gap - h;
      left = align === 'end' ? a.right - w : align === 'center' ? a.left + a.width / 2 - w / 2 : a.left;
    }
    el.style.left = Math.max(pad, Math.min(left, vw - w - pad)) + 'px';
    el.style.top = Math.max(pad, Math.min(top, vh - h - pad)) + 'px';
    el.dataset.side = s;
  };

  /**
   * Связывает кнопку-триггер и popover-панель (Popover API, top layer).
   * Возвращает { open, close, toggle, isOpen }.
   */
  MG.bindPopover = (trigger, panel, o = {}) => {
    if (!panel.hasAttribute('popover')) panel.setAttribute('popover', 'auto');
    if (!panel.id) panel.id = MG.uid('pop');
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');
    let closedAt = 0;
    const place = () => MG.place(trigger, panel, o);
    const rePlace = MG.raf(place);
    const api = {
      isOpen: () => panel.matches(':popover-open'),
      open() {
        if (api.isOpen()) return;
        o.onBeforeOpen && o.onBeforeOpen();
        panel.showPopover();
        place();
        o.onOpen && o.onOpen();
      },
      close() { if (api.isOpen()) panel.hidePopover(); },
      toggle() { api.isOpen() ? api.close() : api.open(); },
    };
    panel.addEventListener('toggle', (e) => {
      const open = e.newState === 'open';
      trigger.setAttribute('aria-expanded', String(open));
      if (open) { addEventListener('scroll', rePlace, true); addEventListener('resize', rePlace); }
      else { closedAt = performance.now(); removeEventListener('scroll', rePlace, true); removeEventListener('resize', rePlace); o.onClose && o.onClose(); }
    });
    trigger.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      // light-dismiss успевает закрыть панель на pointerdown, поэтому повторное открытие игнорируем
      if (performance.now() - closedAt < 140) return;
      api.toggle();
    });
    return api;
  };

  /* ---------- тема и плотность ---------- */
  const root = document.documentElement;
  /* Выбор пользователя: system | light | dark. На <html> всегда лежит итог: light | dark. */
  const mqLight = window.matchMedia ? matchMedia('(prefers-color-scheme: light)') : null;
  MG.theme = {
    list: ['system', 'light', 'dark'],
    /** Выбор пользователя. */
    get() { const v = MG.store.get('theme', 'system'); return MG.theme.list.includes(v) ? v : 'system'; },
    /** Фактическая тема: light или dark. */
    resolved() { const p = MG.theme.get(); return p === 'system' ? (mqLight && mqLight.matches ? 'light' : 'dark') : p; },
    apply() {
      root.dataset.theme = MG.theme.resolved();
      document.dispatchEvent(new CustomEvent('mg:theme', { detail: { theme: MG.theme.get(), resolved: root.dataset.theme } }));
    },
    set(name) {
      if (!MG.theme.list.includes(name)) return;
      MG.store.set('theme', name);
      MG.theme.apply();
    },
  };
  /* системная тема меняется на лету, пока выбрано «Системная» */
  if (mqLight) {
    const onSys = () => { if (MG.theme.get() === 'system') MG.theme.apply(); };
    mqLight.addEventListener ? mqLight.addEventListener('change', onSys) : mqLight.addListener(onSys);
  }
  MG.theme.apply();
  MG.density = {
    list: ['comfortable', 'compact', 'terminal'],
    get() { return root.dataset.density || 'comfortable'; },
    set(name) {
      if (!MG.density.list.includes(name)) return;
      root.dataset.density = name;
      MG.store.set('density', name);
      document.dispatchEvent(new CustomEvent('mg:density', { detail: { density: name } }));
    },
  };


  /* ---------- копирование ---------- */
  MG.copy = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (er) { /* noop */ }
      ta.remove();
      return ok;
    }
  };
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-mg-copy]');
    if (!b) return;
    const sel = b.dataset.mgCopyTarget;
    const text = sel ? (document.querySelector(sel) || {}).textContent : b.dataset.mgCopy;
    if (text == null) return;
    const ok = await MG.copy(text);
    const label = b.querySelector('[data-label]');
    const prev = label ? label.textContent : null;
    b.dataset.copied = ok ? 'true' : 'error';
    if (label) label.textContent = ok ? 'Скопировано' : 'Не удалось';
    clearTimeout(b._t);
    b._t = setTimeout(() => { delete b.dataset.copied; if (label) label.textContent = prev; }, 1600);
  });
})();

export {};
