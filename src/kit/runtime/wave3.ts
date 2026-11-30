// @ts-nocheck
/* Поведение третьей волны. Файл дополняется по частям: toggle, группа, таблица с фильтром. */
(function () {
  'use strict';
  const MG = window.MG;
  if (MG.loaded.wave3) return;
  MG.loaded.wave3 = true;
  const { Component } = MG;

  class Toggle extends Component {
    init() {
      this.btn = this.el.matches('button') ? this.el : this.el.querySelector('button');
      if (!this.btn.hasAttribute('aria-pressed')) this.btn.setAttribute('aria-pressed', 'false');
      this.btn.addEventListener('click', () => {
        const pressed = this.btn.getAttribute('aria-pressed') !== 'true';
        this.btn.setAttribute('aria-pressed', String(pressed));
        this.emit('change', { pressed });
      });
    }
  }
  Toggle.register('toggle');

  class ToggleGroup extends Component {
    init() {
      this.multiple = this.el.hasAttribute('data-multiple');
      this.buttons = Array.from(this.el.querySelectorAll('button'));
      this.buttons.forEach((b) => {
        if (!b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => this.press(b));
      });
    }
    press(b) {
      const on = b.getAttribute('aria-pressed') === 'true';
      if (this.multiple) b.setAttribute('aria-pressed', String(!on));
      else this.buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const picked = this.buttons.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.dataset.value || x.textContent.trim());
      this.emit('change', { value: this.multiple ? picked : picked[0] || '' });
    }
  }
  ToggleGroup.register('togglegroup');

  class DataTable extends Component {
    init() {
      this.table = this.el.querySelector('table');
      this.body = this.table.tBodies[0];
      this.size = Number(this.el.dataset.pageSize) || 5;
      this.page = 0;
      this.q = '';
      const filter = this.el.querySelector('[data-table-filter]');
      if (filter) filter.addEventListener('input', () => { this.q = filter.value.trim().toLowerCase(); this.page = 0; this.render(); });
      const prev = this.el.querySelector('[data-table-prev]');
      const next = this.el.querySelector('[data-table-next]');
      if (prev) prev.addEventListener('click', () => { this.page = Math.max(0, this.page - 1); this.render(); });
      if (next) next.addEventListener('click', () => { this.page += 1; this.render(); });
      this.el.addEventListener('click', (e) => { if (e.target.closest('th[data-sort] button, th[data-sort]')) this.render(); });
      this.render();
    }
    render() {
      const rows = Array.from(this.body.rows);
      const match = rows.filter((r) => !this.q || r.textContent.toLowerCase().includes(this.q));
      const pages = Math.max(1, Math.ceil(match.length / this.size));
      if (this.page > pages - 1) this.page = pages - 1;
      const start = this.page * this.size;
      const slice = match.slice(start, start + this.size);
      const visible = new Set(slice);
      rows.forEach((r) => { r.hidden = !visible.has(r); });
      const range = this.el.querySelector('[data-table-range]');
      if (range) range.textContent = match.length ? `${start + 1}–${start + slice.length} из ${match.length}` : 'Ничего не найдено';
      const prev = this.el.querySelector('[data-table-prev]');
      const next = this.el.querySelector('[data-table-next]');
      if (prev) prev.disabled = this.page <= 0;
      if (next) next.disabled = this.page >= pages - 1;
      this.emit('page', { page: this.page + 1, total: match.length });
    }
  }
  DataTable.register('datatable');
})();

export {};
