// @ts-nocheck
/* Поведение компонентов, добавленных после первого релиза: боковое меню, текстовая область.
   Подключается после components.ts (см. load.ts). */
(function () {
  'use strict';
  const MG = window.MG;
  if (MG.loaded.extra) return;
  MG.loaded.extra = true;
  const { Component } = MG;

  /* ======================= Sidebar ======================= */
  class Sidebar extends Component {
    init() {
      const el = this.el;
      this.toggleBtn = el.querySelector('[data-sidebar-toggle]');
      this.persist = el.dataset.persist ? 'sidebar-' + el.dataset.persist : null;
      const saved = this.persist ? MG.store.get(this.persist, null) : null;
      this.collapsed = saved !== null ? saved === 'true' : el.dataset.collapsed === 'true';
      if (this.toggleBtn) this.toggleBtn.addEventListener('click', () => {
        // на узком экране кнопка закрывает выезжающую панель, на широком сворачивает
        if (this.isDrawer()) this.close();
        else this.setCollapsed(!this.collapsed);
      });
      const scrim = el.querySelector('.mg-sidebar__scrim');
      if (scrim) scrim.addEventListener('click', () => this.close());
      el.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.hasAttribute('data-open')) { this.close(); } });
      el.addEventListener('click', (e) => { if (this.isDrawer() && e.target.closest('a.mg-sidebar__item')) this.close(); });
      el.querySelectorAll('[data-sidebar-sub]').forEach((btn) => {
        const branch = btn.closest('.mg-sidebar__branch');
        const sub = branch && branch.querySelector('.mg-sidebar__sub');
        if (!branch || !sub) return;
        if (!btn.hasAttribute('aria-expanded')) btn.setAttribute('aria-expanded', String(branch.hasAttribute('data-open')));
        btn.addEventListener('click', () => {
          if (this.collapsed && !this.isDrawer()) this.fly(branch, btn, sub);
          else this.toggleBranch(branch, btn);
        });
        btn.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.closeFly(); });
      });
      this.setCollapsed(this.collapsed, { silent: true });
    }
    toggleBranch(branch, btn) {
      const open = !branch.hasAttribute('data-open');
      branch.toggleAttribute('data-open', open);
      btn.setAttribute('aria-expanded', String(open));
      this.emit('submenu', { open, item: btn });
    }
    fly(branch, btn, sub) {
      const same = branch.hasAttribute('data-open') && sub.matches(':popover-open');
      this.closeFly();
      if (same) return;
      branch.setAttribute('data-open', '');
      btn.setAttribute('aria-expanded', 'true');
      sub.setAttribute('popover', 'manual');
      sub.showPopover();
      MG.place(btn, sub, { side: 'right', align: 'start', gap: 8 });
    }
    closeFly() {
      this.el.querySelectorAll('.mg-sidebar__sub').forEach((sub) => {
        if (sub.matches(':popover-open')) sub.hidePopover();
      });
      if (this.collapsed) this.el.querySelectorAll('.mg-sidebar__branch').forEach((b) => b.removeAttribute('data-open'));
    }
    isDrawer() { return this.el.hasAttribute('data-responsive') && matchMedia('(max-width:767px)').matches; }
    setCollapsed(on, { silent = false } = {}) {
      this.collapsed = !!on;
      this.el.dataset.collapsed = String(this.collapsed);
      if (this.toggleBtn) {
        this.toggleBtn.setAttribute('aria-expanded', String(!this.collapsed));
        this.toggleBtn.setAttribute('aria-label', this.collapsed ? 'Развернуть меню' : 'Свернуть меню');
      }
      // в свёрнутом виде подпись пункта показывается подсказкой справа
      this.el.querySelectorAll('.mg-sidebar__item').forEach((it) => {
        const t = it.querySelector('.mg-sidebar__text');
        if (this.collapsed && t) { it.setAttribute('data-tip', t.textContent.trim()); it.dataset.tipSide = 'right'; }
        else { it.removeAttribute('data-tip'); }
      });
      if (this.persist) MG.store.set(this.persist, String(this.collapsed));
      this.closeFly && this.closeFly();
      if (!silent) this.emit('collapse', { collapsed: this.collapsed });
    }
    open() {
      this.el.setAttribute('data-open', '');
      const first = this.el.querySelector('.mg-sidebar__item');
      if (first) first.focus();
      this.emit('toggle', { open: true });
    }
    close() {
      this.el.removeAttribute('data-open');
      this.emit('toggle', { open: false });
    }
  }
  Sidebar.register('sidebar');

  /* ======================= Navbar ======================= */
  class Navbar extends Component {
    init() {
      this.el.querySelectorAll('[data-navbar-menu]').forEach((item) => {
        const btn = item.querySelector('button');
        const panel = item.querySelector('.mg-navbar__panel');
        if (!btn || !panel) return;
        const api = MG.bindPopover(btn, panel, { align: 'start', gap: 8 });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); api.open(); const a = panel.querySelector('a'); if (a) a.focus(); }
          if (e.key === 'Escape') api.close();
        });
        panel.addEventListener('keydown', (e) => {
          const links = Array.from(panel.querySelectorAll('a'));
          const i = links.indexOf(document.activeElement);
          if (e.key === 'ArrowDown') { e.preventDefault(); (links[Math.min(i + 1, links.length - 1)] || links[0]).focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); links[Math.max(i - 1, 0)].focus(); }
          else if (e.key === 'Escape') { e.preventDefault(); api.close(); btn.focus(); }
        });
      });
      const burger = this.el.querySelector('[data-navbar-open]');
      const drawer = this.el.querySelector('.mg-navbar__drawer');
      if (burger && drawer) burger.addEventListener('click', () => { if (!drawer.open) drawer.showModal(); });
      if (drawer) drawer.addEventListener('click', (e) => { if (e.target.closest('a')) drawer.close(); });
      this.el.querySelectorAll('[data-navbar-sub]').forEach((btn) => {
        const sub = btn.nextElementSibling;
        if (!sub) return;
        btn.addEventListener('click', () => {
          const open = btn.getAttribute('aria-expanded') !== 'true';
          btn.setAttribute('aria-expanded', String(open));
          sub.hidden = !open;
        });
      });
    }
  }
  Navbar.register('navbar');

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-mg-sidebar-open]');
    if (!t) return;
    const el = document.querySelector(t.dataset.mgSidebarOpen);
    const inst = el && el.__mg && el.__mg.sidebar;
    if (!inst) return;
    e.preventDefault();
    if (inst.isDrawer()) inst.open(); else inst.setCollapsed(!inst.collapsed);
  });

  /* ======================= Textarea: счётчик и автовысота ======================= */
  class Textarea extends Component {
    init() {
      this.ta = this.el.matches('textarea') ? this.el : this.el.querySelector('textarea');
      this.counter = this.el.querySelector('[data-counter]') || this.el.querySelector('.mg-counter');
      this.max = +this.ta.dataset.max || (this.ta.maxLength > 0 ? this.ta.maxLength : 0);
      this.auto = this.ta.hasAttribute('data-autosize');
      this.ta.addEventListener('input', () => this.update());
      this.update();
      if (this.auto) requestAnimationFrame(() => this.fit());
    }
    update() {
      const n = this.ta.value.length;
      if (this.counter) {
        this.counter.textContent = this.max ? `${n} / ${this.max}` : String(n);
        this.counter.toggleAttribute('data-near', !!this.max && n >= this.max * 0.9 && n <= this.max);
        this.counter.toggleAttribute('data-over', !!this.max && n > this.max);
      }
      if (this.max) this.ta.setAttribute('aria-invalid', String(n > this.max));
      if (this.auto) this.fit();
    }
    fit() {
      const ta = this.ta;
      ta.style.height = 'auto';
      const lim = +ta.dataset.maxHeight || 320;
      ta.style.height = Math.min(ta.scrollHeight + 2, lim) + 'px';
      ta.style.overflowY = ta.scrollHeight + 2 > lim ? 'auto' : 'hidden';
    }
  }
  Textarea.register('textarea');

  MG.init(document);
})();

export {};
