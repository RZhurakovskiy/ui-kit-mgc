// @ts-nocheck
/* Перенос js/components.js: Tabs, Select, Menu, Popover, Dialog, Toast, Slider, Stepper, Table. */
/* ==========================================================================
   MGC Glass · components.js
   Поведение компонентов: каждый — класс на базе MG.Component.
   Разметка декларативная: <div data-mg="tabs"> … Всё подхватывает MG.init().
   ========================================================================== */
(function () {
  'use strict';
  const MG = window.MG;
  if (MG.loaded.components) return;
  MG.loaded.components = true;
  const { Component, ic, esc } = MG;

  /* ======================= Tabs ======================= */
  class Tabs extends Component {
    init() {
      const el = this.el;
      this.list = el.matches('.mg-tabs,[role="tablist"]') ? el : el.querySelector('.mg-tabs,[role="tablist"]');
      this.tabs = Array.from(this.list.querySelectorAll('[role="tab"]'));
      this.ind = document.createElement('span');
      this.ind.className = 'mg-tabs__ind';
      this.ind.setAttribute('aria-hidden', 'true');
      this.list.prepend(this.ind);
      this.panels = this.tabs.map((t) => {
        const id = t.getAttribute('aria-controls');
        return id ? (el.querySelector('#' + CSS.escape(id)) || document.getElementById(id)) : null;
      });
      this.tabs.forEach((t, i) => {
        if (!t.id) t.id = MG.uid('tab');
        const p = this.panels[i];
        if (p) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', t.id); p.classList.add('mg-tabpanel'); p.tabIndex = 0; }
        t.addEventListener('click', () => this.select(i));
        t.addEventListener('keydown', (e) => this.onKey(e, i));
      });
      const start = Math.max(0, this.tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
      this.select(start, { silent: true });
      new ResizeObserver(() => this.move()).observe(this.list);
      requestAnimationFrame(() => requestAnimationFrame(() => { this.list.dataset.ready = ''; }));
      document.fonts && document.fonts.ready.then(() => this.move());
    }
    onKey(e, i) {
      const n = this.tabs.length;
      const k = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      this.select(k);
      this.tabs[k].focus();
    }
    select(i, { silent = false } = {}) {
      this.index = i;
      this.tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', String(i === j));
        t.tabIndex = i === j ? 0 : -1;
        if (this.panels[j]) this.panels[j].hidden = i !== j;
      });
      this.move();
      if (!silent) this.emit('change', { index: i, tab: this.tabs[i] });
    }
    move() {
      const t = this.tabs[this.index];
      if (!t || !t.offsetWidth) return;
      this.list.style.setProperty('--x', t.offsetLeft + 'px');
      this.list.style.setProperty('--w', t.offsetWidth + 'px');
    }
  }
  Tabs.register('tabs');

  /* ======================= Accordion ======================= */
  class Accordion extends Component {
    init() {
      this.single = this.el.hasAttribute('data-single');
      this.items = Array.from(this.el.querySelectorAll('.mg-acc__item'));
      this.items.forEach((item) => {
        const btn = item.querySelector('.mg-acc__trigger');
        const panel = item.querySelector('.mg-acc__panel');
        panel.id = panel.id || MG.uid('acc');
        btn.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'region');
        if (!btn.hasAttribute('aria-expanded')) btn.setAttribute('aria-expanded', 'false');
        this.sync(btn, panel);
        btn.addEventListener('click', () => {
          const open = btn.getAttribute('aria-expanded') !== 'true';
          if (open && this.single) this.items.forEach((o) => { if (o !== item) this.set(o, false); });
          this.set(item, open);
        });
      });
    }
    set(item, open) {
      const btn = item.querySelector('.mg-acc__trigger');
      btn.setAttribute('aria-expanded', String(open));
      this.sync(btn, item.querySelector('.mg-acc__panel'));
    }
    sync(btn, panel) { panel.inert = btn.getAttribute('aria-expanded') !== 'true'; }
  }
  Accordion.register('accordion');

  /* ======================= Select / Combobox ======================= */
  class Select extends Component {
    init() {
      const n = (this.native = this.el);
      this.searchable = n.hasAttribute('data-searchable');
      const wrap = document.createElement('div');
      wrap.className = 'mg-select';
      n.before(wrap); wrap.append(n); n.hidden = true;

      const btn = (this.btn = document.createElement('button'));
      btn.type = 'button';
      btn.className = 'mg-select-btn';
      btn.setAttribute('role', 'combobox');
      btn.setAttribute('aria-haspopup', 'listbox');
      if (n.id) { btn.id = n.id; n.removeAttribute('id'); }
      ['aria-label', 'aria-labelledby', 'aria-describedby', 'aria-invalid'].forEach((a) => { if (n.hasAttribute(a)) btn.setAttribute(a, n.getAttribute(a)); });
      btn.disabled = n.disabled;
      btn.innerHTML = `<span></span>${ic('chevron-down')}`;
      wrap.append(btn);

      const pop = (this.pop = document.createElement('div'));
      pop.className = 'mg-listbox-pop mg-listbox mg-glass-3';
      pop.style.maxWidth = 'min(420px,calc(100vw - 16px))';
      if (this.searchable) {
        pop.insertAdjacentHTML('afterbegin', `<div class="mg-listbox__search"><div class="mg-input-wrap">${ic('search')}<input class="mg-input" type="search" placeholder="${esc(n.dataset.searchPlaceholder || 'Поиск…')}" autocomplete="off" aria-label="Поиск"></div></div>`);
        this.search = pop.querySelector('input');
      }
      this.opts = document.createElement('div');
      this.opts.setAttribute('role', 'listbox');
      this.opts.tabIndex = -1;
      pop.append(this.opts);
      wrap.append(pop);

      this.api = MG.bindPopover(btn, pop, { matchWidth: true, onBeforeOpen: () => this.onBeforeOpen(), onOpen: () => this.onOpen(), onClose: () => this.onClose() });
      btn.setAttribute('aria-controls', pop.id);
      this.holder = this.search || this.opts;
      this.items = []; this.active = -1; this.typed = ''; this.typedAt = 0;

      btn.addEventListener('keydown', (e) => {
        if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); this.api.open(); }
      });
      pop.addEventListener('keydown', (e) => this.onKey(e));
      this.opts.addEventListener('click', (e) => {
        const it = e.target.closest('[role="option"]');
        if (it) this.choose(it.dataset.value);
      });
      this.opts.addEventListener('pointermove', (e) => {
        const it = e.target.closest('[role="option"]');
        if (it) this.setActive(this.items.indexOf(it), false);
      });
      if (this.search) this.search.addEventListener('input', () => { this.render(this.search.value.trim().toLowerCase()); this.setActive(0); });
      n.addEventListener('change', () => this.sync());
      n.addEventListener('mg:resync', () => this.sync()); // обёртки Vue меняют опции снаружи
      this.sync();
    }
    sync() {
      const n = this.native;
      const o = n.selectedOptions[0];
      const empty = !o || o.value === '';
      const span = this.btn.firstElementChild;
      span.textContent = empty ? (n.dataset.placeholder || 'Выберите…') : o.text;
      this.btn.toggleAttribute('data-empty', empty);
    }
    render(q = '') {
      const n = this.native;
      this.opts.innerHTML = '';
      this.items = [];
      Array.from(n.options).forEach((o) => {
        if (o.value === '' && o.disabled) return;
        if (q && !o.text.toLowerCase().includes(q)) return;
        const d = document.createElement('div');
        d.className = 'mg-menu-item';
        d.id = MG.uid('opt');
        d.setAttribute('role', 'option');
        d.dataset.value = o.value;
        d.textContent = o.text;
        d.setAttribute('aria-selected', String(o.selected));
        if (o.disabled) d.setAttribute('aria-disabled', 'true');
        this.opts.append(d);
        this.items.push(d);
      });
      if (!this.items.length) this.opts.innerHTML = '<div class="mg-listbox__empty">Ничего не найдено</div>';
    }
    onBeforeOpen() {
      this.render();
      if (this.search) this.search.value = '';
    }
    onOpen() {
      const i = this.items.findIndex((d) => d.getAttribute('aria-selected') === 'true');
      this.setActive(i < 0 ? 0 : i);
      this.holder.focus({ preventScroll: true });
    }
    onClose() { this.holder.removeAttribute('aria-activedescendant'); }
    setActive(i, scroll = true) {
      if (!this.items.length) return;
      i = Math.max(0, Math.min(i, this.items.length - 1));
      this.items.forEach((d, j) => d.toggleAttribute('data-active', j === i));
      this.active = i;
      this.holder.setAttribute('aria-activedescendant', this.items[i].id);
      if (scroll) this.items[i].scrollIntoView({ block: 'nearest' });
    }
    onKey(e) {
      const k = e.key;
      if (k === 'ArrowDown') { e.preventDefault(); this.setActive(this.active + 1); }
      else if (k === 'ArrowUp') { e.preventDefault(); this.setActive(this.active - 1); }
      else if (k === 'Home') { e.preventDefault(); this.setActive(0); }
      else if (k === 'End') { e.preventDefault(); this.setActive(this.items.length - 1); }
      else if (k === 'Enter') { e.preventDefault(); const it = this.items[this.active]; if (it) this.choose(it.dataset.value); }
      else if (k === 'Tab') this.api.close();
      else if (!this.search && k.length === 1) {
        const now = Date.now();
        this.typed = now - this.typedAt > 600 ? k : this.typed + k;
        this.typedAt = now;
        const j = this.items.findIndex((d) => d.textContent.toLowerCase().startsWith(this.typed.toLowerCase()));
        if (j >= 0) this.setActive(j);
      }
    }
    choose(value) {
      this.native.value = value;
      this.native.dispatchEvent(new Event('change', { bubbles: true }));
      this.api.close();
      this.btn.focus();
    }
  }
  Select.register('select');

  /* ======================= Menu ======================= */
  class Menu extends Component {
    init() {
      const el = this.el;
      this.trigger = el.querySelector('[data-menu-trigger],[aria-haspopup]');
      this.panel = el.querySelector('.mg-menu');
      this.panel.setAttribute('role', 'menu');
      this.trigger.setAttribute('aria-haspopup', 'menu');
      this.api = MG.bindPopover(this.trigger, this.panel, { align: this.panel.dataset.align || 'start', onOpen: () => this.focusItem(0) });
      this.items().forEach((i) => { i.tabIndex = -1; });
      this.trigger.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); this.api.open(); if (e.key === 'ArrowUp') this.focusItem(-1); }
      });
      this.panel.addEventListener('keydown', (e) => this.onKey(e));
      this.panel.addEventListener('click', (e) => {
        const it = e.target.closest('[role^="menuitem"]');
        if (!it || it.getAttribute('aria-disabled') === 'true') return;
        if (it.getAttribute('role') === 'menuitemcheckbox') { it.setAttribute('aria-checked', String(it.getAttribute('aria-checked') !== 'true')); }
        else if (it.getAttribute('role') === 'menuitemradio') {
          this.items().filter((o) => o.getAttribute('role') === 'menuitemradio' && o.dataset.group === it.dataset.group).forEach((o) => o.setAttribute('aria-checked', String(o === it)));
        }
        this.emit('select', { value: it.dataset.value || it.textContent.trim(), item: it });
        if (it.getAttribute('role') === 'menuitem' || it.getAttribute('role') === 'menuitemradio') this.api.close();
      });
    }
    items() { return Array.from(this.panel.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])')); }
    focusItem(i) {
      const list = this.items();
      if (!list.length) return;
      list[(i + list.length) % list.length].focus();
    }
    onKey(e) {
      const list = this.items();
      const cur = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); this.focusItem(cur + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.focusItem(cur - 1); }
      else if (e.key === 'Home') { e.preventDefault(); this.focusItem(0); }
      else if (e.key === 'End') { e.preventDefault(); this.focusItem(-1); }
      else if (e.key === 'Tab') this.api.close();
    }
  }
  Menu.register('menu');

  /* ======================= Popover ======================= */
  class Popover extends Component {
    init() {
      const trigger = this.el.querySelector('[data-popover-trigger]') || this.el.querySelector('button');
      const panel = this.el.querySelector('.mg-popover');
      this.api = MG.bindPopover(trigger, panel, { side: panel.dataset.side || 'bottom', align: panel.dataset.align || 'start' });
    }
  }
  Popover.register('popover');

  /* ======================= Tooltip (глобальный) ======================= */
  (function tooltips() {
    let tip, timer, current;
    const ensure = () => {
      if (tip) return tip;
      tip = document.createElement('div');
      tip.className = 'mg-tooltip';
      tip.setAttribute('popover', 'manual');
      tip.setAttribute('role', 'tooltip');
      tip.id = 'mg-tooltip';
      document.body.append(tip);
      return tip;
    };
    const show = (el) => {
      const text = el.getAttribute('data-tip');
      if (!text) return;
      current = el;
      ensure().textContent = text;
      el.setAttribute('aria-describedby', 'mg-tooltip');
      if (!tip.matches(':popover-open')) tip.showPopover();
      MG.place(el, tip, { side: el.dataset.tipSide || 'top', align: 'center', gap: 8 });
    };
    const hide = () => {
      clearTimeout(timer);
      if (current) current.removeAttribute('aria-describedby');
      current = null;
      if (tip && tip.matches(':popover-open')) tip.hidePopover();
    };
    document.addEventListener('pointerover', (e) => {
      const el = e.target.closest && e.target.closest('[data-tip]');
      if (!el || el === current || e.pointerType === 'touch') return;
      clearTimeout(timer);
      timer = setTimeout(() => show(el), tip && tip.matches(':popover-open') ? 0 : 380);
    });
    document.addEventListener('pointerout', (e) => {
      const el = e.target.closest && e.target.closest('[data-tip]');
      if (el && !el.contains(e.relatedTarget)) hide();
    });
    document.addEventListener('focusin', (e) => { const el = e.target.closest && e.target.closest('[data-tip]'); if (el && el.matches(':focus-visible')) show(el); });
    document.addEventListener('focusout', hide);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
    document.addEventListener('pointerdown', hide);
    addEventListener('scroll', hide, true);
  })();

  /* ======================= Dialog / Sheet ======================= */
  MG.dialog = {
    open(target) {
      const d = typeof target === 'string' ? document.querySelector(target) : target;
      if (d && d.showModal && !d.open) d.showModal();
      return d;
    },
    close(target) {
      const d = typeof target === 'string' ? document.querySelector(target) : target;
      if (d && d.open) d.close();
    },
  };
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-mg-open]');
    if (opener) { e.preventDefault(); MG.dialog.open(opener.dataset.mgOpen); return; }
    const closer = e.target.closest('[data-mg-close]');
    if (closer) {
      const d = closer.closest('dialog');
      if (d) { d.close(closer.dataset.mgClose || ''); return; }
      const p = closer.closest('[popover]');
      if (p && p.matches(':popover-open')) p.hidePopover();
      return;
    }
    const d = e.target;
    if (d.matches && d.matches('dialog.mg-dialog') && !d.hasAttribute('data-static')) {
      const r = d.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside) d.close('backdrop');
    }
  });

  /* ======================= Toast ======================= */
  const TONE_ICON = { ok: 'check-circle', warn: 'alert-triangle', err: 'alert-circle', info: 'info', neutral: 'bell' };
  let lastToast = { key: '', at: 0 };
  MG.toast = ({ title = '', description = '', tone = 'neutral', duration = 5000, action } = {}) => {
    // два одинаковых уведомления подряд (двойной клик, повторный обработчик) сливаются в одно
    const key = `${tone}|${title}|${description}`;
    const now = performance.now();
    if (key === lastToast.key && now - lastToast.at < 400) return { close() {} };
    lastToast = { key, at: now };
    let box = document.getElementById('mg-toaster');
    if (!box) {
      box = document.createElement('div');
      box.id = 'mg-toaster';
      box.className = 'mg-toaster';
      box.setAttribute('popover', 'manual');
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', 'Уведомления');
      document.body.append(box);
    }
    // поднимаем контейнер над открытыми диалогами
    if (box.matches(':popover-open')) box.hidePopover();
    box.showPopover();

    const t = document.createElement('div');
    t.className = 'mg-toast mg-glass-3';
    t.dataset.tone = tone;
    t.setAttribute('role', tone === 'err' ? 'alert' : 'status');
    t.innerHTML = `${ic(TONE_ICON[tone] || 'bell')}<div class="mg-grow"><div class="mg-toast__title">${esc(title)}</div>${description ? `<div class="mg-toast__desc">${esc(description)}</div>` : ''}${action ? `<div class="mg-toast__act"><button class="mg-btn mg-btn--sm" type="button" data-act>${esc(action.label)}</button></div>` : ''}</div><button class="mg-btn mg-btn--ghost mg-btn--sm mg-btn--icon" type="button" aria-label="Закрыть" data-x>${ic('x')}</button>`;
    box.append(t);
    let timer;
    const remove = () => {
      clearTimeout(timer);
      if (t.dataset.leaving) return;
      t.dataset.leaving = '';
      t.addEventListener('animationend', () => { t.remove(); if (!box.children.length && box.matches(':popover-open')) box.hidePopover(); }, { once: true });
    };
    t.querySelector('[data-x]').addEventListener('click', remove);
    const act = t.querySelector('[data-act]');
    if (act) act.addEventListener('click', () => { action.onClick && action.onClick(); remove(); });
    if (duration > 0) {
      const start = () => { timer = setTimeout(remove, duration); };
      t.addEventListener('pointerenter', () => clearTimeout(timer));
      t.addEventListener('pointerleave', start);
      start();
    }
    return { close: remove };
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mg-toast]');
    if (!b) return;
    try { MG.toast(JSON.parse(b.dataset.mgToast)); } catch (er) { console.warn('data-mg-toast: неверный JSON', er); }
  });

  /* ======================= Slider ======================= */
  class Slider extends Component {
    init() {
      const upd = () => {
        const min = +this.el.min || 0, max = +this.el.max || 100;
        this.el.style.setProperty('--fill', ((this.el.value - min) / (max - min)) * 100 + '%');
        const out = this.el.dataset.output && document.querySelector(this.el.dataset.output);
        if (out) out.textContent = this.el.value + (this.el.dataset.unit || '');
      };
      this.el.addEventListener('input', upd);
      upd();
    }
  }
  Slider.register('slider');

  /* ======================= Stepper ======================= */
  class Stepper extends Component {
    init() {
      this.input = this.el.querySelector('input');
      this.el.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => this.step(+b.dataset.step)));
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') { e.preventDefault(); this.step(1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); this.step(-1); }
      });
    }
    step(dir) {
      const i = this.input;
      const st = +i.step || 1, min = i.min === '' ? -Infinity : +i.min, max = i.max === '' ? Infinity : +i.max;
      const v = Math.min(max, Math.max(min, (+i.value || 0) + dir * st));
      // нативный сеттер: React иначе не заметит изменение и не вызовет onChange
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v);
      i.dispatchEvent(new Event('input', { bubbles: true }));
      i.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  Stepper.register('stepper');

  /* ======================= Table: сортировка и выбор строк ======================= */
  class Table extends Component {
    init() {
      this.table = this.el.matches('table') ? this.el : this.el.querySelector('table');
      this.body = this.table.tBodies[0];
      this.table.querySelectorAll('th[data-sort]').forEach((th, _i, all) => {
        if (!th.querySelector('button')) th.innerHTML = `<button type="button">${th.innerHTML}${ic('chevrons-up-down')}</button>`;
        th.querySelector('button').addEventListener('click', () => {
          const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
          all.forEach((o) => o.removeAttribute('aria-sort'));
          th.setAttribute('aria-sort', dir);
          this.sort(th.cellIndex, th.dataset.sort, dir);
        });
      });
      this.all = this.table.querySelector('[data-select-all]');
      this.count = this.el.querySelector('[data-selected-count]') || document.querySelector(this.el.dataset.countTarget || 'x-none');
      if (this.all) this.all.addEventListener('change', () => {
        this.rows().forEach((r) => this.mark(r, this.all.checked));
        this.updateAll();
      });
      this.body.addEventListener('change', (e) => {
        const cb = e.target.closest('[data-select-row]');
        if (!cb) return;
        this.mark(cb.closest('tr'), cb.checked);
        this.updateAll();
      });
    }
    rows() { return Array.from(this.body.rows); }
    mark(tr, on) {
      const cb = tr.querySelector('[data-select-row]');
      if (cb) cb.checked = on;
      tr.setAttribute('aria-selected', String(on));
    }
    updateAll() {
      const rows = this.rows();
      const n = rows.filter((r) => r.getAttribute('aria-selected') === 'true').length;
      if (this.all) { this.all.checked = n === rows.length && n > 0; this.all.indeterminate = n > 0 && n < rows.length; }
      if (this.count) this.count.textContent = n ? `Выбрано: ${n}` : '';
      this.emit('selection', { count: n });
    }
    sort(col, type, dir) {
      const val = (tr) => {
        const c = tr.cells[col];
        const v = c.dataset.v !== undefined ? c.dataset.v : c.textContent.trim();
        return type === 'num' ? parseFloat(String(v).replace(/\s/g, '').replace(',', '.')) || 0 : String(v).toLowerCase();
      };
      const k = dir === 'ascending' ? 1 : -1;
      const rows = this.rows().sort((a, b) => {
        const x = val(a), y = val(b);
        return (x > y ? 1 : x < y ? -1 : 0) * k;
      });
      rows.forEach((r) => this.body.append(r));
    }
  }
  Table.register('table');

  /* ======================= Автозапуск ======================= */
  const boot = () => MG.init(document);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

export {};
