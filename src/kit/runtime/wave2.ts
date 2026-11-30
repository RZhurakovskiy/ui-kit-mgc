// @ts-nocheck
/* Поведение компонентов второй волны: Combobox, Tags, Pin, Collapsible, HoverCard, DatePicker, Dropzone, Command. */
(function () {
  'use strict';
  const MG = window.MG;
  if (MG.loaded.wave2) return;
  MG.loaded.wave2 = true;
  const { Component, esc, ic } = MG;
  const setValue = (input, v) => {
    // нативный сеттер: React иначе не заметит изменение
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, v);
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  /* ======================= Combobox ======================= */
  class Combobox extends Component {
    init() {
      this.input = this.el.querySelector('input');
      this.panel = this.el.querySelector('.mg-listbox-pop') || this.el.querySelector('[popover]');
      this.panel.setAttribute('popover', 'manual');
      this.panel.id = this.panel.id || MG.uid('cb');
      this.list = this.panel.querySelector('[role="listbox"]') || this.panel;
      this.list.setAttribute('role', 'listbox');
      this.all = Array.from(this.list.querySelectorAll('[role="option"]'));
      this.all.forEach((o) => { o.id = o.id || MG.uid('opt'); });
      this.strict = this.el.hasAttribute('data-strict');
      this.active = -1;
      const i = this.input;
      i.setAttribute('role', 'combobox');
      i.setAttribute('aria-autocomplete', 'list');
      i.setAttribute('aria-expanded', 'false');
      i.setAttribute('aria-controls', this.panel.id);
      i.autocomplete = 'off';
      i.addEventListener('input', () => { this.filter(); this.open(); });
      i.addEventListener('focus', () => { if (this.el.hasAttribute('data-open-on-focus')) { this.filter(); this.open(); } });
      i.addEventListener('keydown', (e) => this.onKey(e));
      i.addEventListener('blur', () => setTimeout(() => this.close(), 120));
      this.list.addEventListener('pointerdown', (e) => e.preventDefault());
      this.list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (o) this.choose(o); });
    }
    visible() { return this.all.filter((o) => !o.hidden); }
    filter() {
      const q = this.input.value.trim().toLowerCase();
      this.all.forEach((o) => { o.hidden = !!q && !o.textContent.toLowerCase().includes(q); });
      let empty = this.list.querySelector('.mg-listbox__empty');
      if (!empty) { empty = document.createElement('div'); empty.className = 'mg-listbox__empty'; empty.textContent = this.el.dataset.empty || 'Ничего не найдено'; this.list.append(empty); }
      empty.hidden = this.visible().length > 0;
      this.setActive(this.visible().length ? 0 : -1);
    }
    open() {
      if (!this.panel.matches(':popover-open')) { this.panel.showPopover(); }
      this.input.setAttribute('aria-expanded', 'true');
      MG.place(this.input, this.panel, { matchWidth: true, gap: 6 });
      if (this.active < 0) this.setActive(0);
    }
    close() {
      if (this.panel.matches(':popover-open')) this.panel.hidePopover();
      this.input.setAttribute('aria-expanded', 'false');
      this.input.removeAttribute('aria-activedescendant');
    }
    setActive(i) {
      const v = this.visible();
      this.active = v.length ? Math.max(0, Math.min(i, v.length - 1)) : -1;
      this.all.forEach((o) => o.toggleAttribute('data-active', v[this.active] === o));
      if (v[this.active]) { this.input.setAttribute('aria-activedescendant', v[this.active].id); v[this.active].scrollIntoView({ block: 'nearest' }); }
    }
    choose(o) {
      const text = o.dataset.label || o.textContent.trim();
      setValue(this.input, text);
      this.all.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
      this.emit('select', { value: o.dataset.value || text, item: o });
      this.close();
    }
    onKey(e) {
      const open = this.panel.matches(':popover-open');
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { this.filter(); this.open(); } else this.setActive(this.active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.setActive(this.active - 1); }
      else if (e.key === 'Enter' && open) { const o = this.visible()[this.active]; if (o) { e.preventDefault(); this.choose(o); } }
      else if (e.key === 'Escape' && open) { e.preventDefault(); this.close(); }
    }
  }
  Combobox.register('combobox');

  /* ======================= Tags ======================= */
  class Tags extends Component {
    init() {
      this.input = this.el.querySelector('.mg-tags__input');
      this.hidden = this.el.querySelector('input[type="hidden"]');
      this.max = +this.el.dataset.max || Infinity;
      this.tags = [];
      const initial = this.hidden && this.hidden.value ? this.hidden.value.split(',').map((s) => s.trim()).filter(Boolean) : [];
      initial.forEach((t) => this.add(t, true));
      this.el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-tag-remove]');
        if (b) { this.remove(b.closest('.mg-tag').dataset.tag); this.input.focus(); }
        else this.input.focus();
      });
      this.input.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ',') && this.input.value.trim()) { e.preventDefault(); this.add(this.input.value); this.input.value = ''; }
        else if (e.key === 'Backspace' && !this.input.value && this.tags.length) this.remove(this.tags[this.tags.length - 1]);
      });
      this.input.addEventListener('blur', () => { if (this.input.value.trim()) { this.add(this.input.value); this.input.value = ''; } });
      this.input.addEventListener('paste', (e) => {
        const text = (e.clipboardData || window.clipboardData).getData('text');
        if (/[,\n;]/.test(text)) { e.preventDefault(); text.split(/[,\n;]/).forEach((t) => this.add(t)); }
      });
    }
    add(raw, silent) {
      const t = String(raw).replace(/[,]/g, '').trim();
      if (!t || this.tags.length >= this.max || this.tags.some((x) => x.toLowerCase() === t.toLowerCase())) return;
      this.tags.push(t);
      const chip = document.createElement('span');
      chip.className = 'mg-tag';
      chip.dataset.tag = t;
      chip.innerHTML = `${esc(t)}<button type="button" data-tag-remove aria-label="Удалить ${esc(t)}">${ic('x')}</button>`;
      this.input.before(chip);
      this.sync(silent);
    }
    remove(t) {
      this.tags = this.tags.filter((x) => x !== t);
      Array.from(this.el.querySelectorAll('.mg-tag')).filter((c) => c.dataset.tag === t).forEach((c) => c.remove());
      this.sync();
    }
    sync(silent) {
      if (this.hidden) this.hidden.value = this.tags.join(',');
      if (!silent) this.emit('tags', { tags: [...this.tags] });
    }
  }
  Tags.register('tags');

  /* ======================= PIN ======================= */
  class Pin extends Component {
    init() {
      const n = +this.el.dataset.length || 4;
      this.hidden = this.el.querySelector('input[type="hidden"]');
      this.cells = [];
      for (let i = 0; i < n; i++) {
        const c = document.createElement('input');
        c.type = this.el.hasAttribute('data-mask') ? 'password' : 'text';
        c.inputMode = this.el.dataset.mode === 'text' ? 'text' : 'numeric';
        c.maxLength = 1;
        c.autocomplete = i === 0 ? 'one-time-code' : 'off';
        c.setAttribute('aria-label', `Символ ${i + 1} из ${n}`);
        this.el.append(c);
        this.cells.push(c);
      }
      this.el.setAttribute('role', 'group');
      this.el.addEventListener('input', (e) => {
        const i = this.cells.indexOf(e.target);
        if (i < 0) return;
        const numeric = this.cells[0].inputMode === 'numeric';
        let v = e.target.value;
        if (numeric) v = v.replace(/\D/g, '');
        e.target.value = v.slice(-1);
        if (v && i < n - 1) this.cells[i + 1].focus();
        this.sync();
      });
      this.el.addEventListener('keydown', (e) => {
        const i = this.cells.indexOf(e.target);
        if (e.key === 'Backspace' && !e.target.value && i > 0) { this.cells[i - 1].focus(); this.cells[i - 1].value = ''; this.sync(); }
        else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); this.cells[i - 1].focus(); }
        else if (e.key === 'ArrowRight' && i < n - 1) { e.preventDefault(); this.cells[i + 1].focus(); }
      });
      this.el.addEventListener('focusin', (e) => { if (this.cells.includes(e.target)) e.target.select(); });
      this.el.addEventListener('paste', (e) => {
        e.preventDefault();
        let t = (e.clipboardData || window.clipboardData).getData('text').trim();
        if (this.cells[0].inputMode === 'numeric') t = t.replace(/\D/g, '');
        t.slice(0, n).split('').forEach((ch, i) => { this.cells[i].value = ch; });
        this.cells[Math.min(t.length, n - 1)].focus();
        this.sync();
      });
    }
    get value() { return this.cells.map((c) => c.value).join(''); }
    clear() { this.cells.forEach((c) => { c.value = ''; }); this.el.removeAttribute('data-invalid'); this.cells[0].focus(); this.sync(); }
    sync() {
      if (this.hidden) this.hidden.value = this.value;
      this.emit('pin', { value: this.value });
      if (this.value.length === this.cells.length) this.emit('complete', { value: this.value });
    }
  }
  Pin.register('pin');

  /* ======================= Collapsible ======================= */
  class Collapsible extends Component {
    init() {
      this.trigger = this.el.querySelector('[data-collapsible-trigger]');
      this.body = this.el.querySelector('.mg-collapse');
      if (!this.body.id) this.body.id = MG.uid('col');
      this.trigger.setAttribute('aria-controls', this.body.id);
      this.set(this.el.hasAttribute('data-open'), true);
      this.trigger.addEventListener('click', () => this.set(!this.isOpen()));
    }
    isOpen() { return this.body.hasAttribute('data-open'); }
    set(open, silent) {
      this.body.toggleAttribute('data-open', open);
      this.el.toggleAttribute('data-open', open);
      this.body.inert = !open;
      this.trigger.setAttribute('aria-expanded', String(open));
      if (!silent) this.emit('toggle', { open });
    }
  }
  Collapsible.register('collapsible');

  /* ======================= HoverCard ======================= */
  class HoverCard extends Component {
    init() {
      this.trigger = this.el.querySelector('[data-hovercard-trigger]') || this.el.firstElementChild;
      this.panel = this.el.querySelector('.mg-hovercard');
      this.panel.setAttribute('popover', 'manual');
      this.panel.id = this.panel.id || MG.uid('hc');
      this.trigger.setAttribute('aria-describedby', this.panel.id);
      const openAfter = this.el.dataset.delay === undefined ? 320 : +this.el.dataset.delay;
      const show = () => { clearTimeout(this.t); this.t = setTimeout(() => this.open(), openAfter); };
      const hide = () => { clearTimeout(this.t); this.t = setTimeout(() => this.close(), 180); };
      [this.trigger, this.panel].forEach((n) => {
        n.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') show(); });
        n.addEventListener('pointerleave', hide);
      });
      this.trigger.addEventListener('focus', show);
      this.trigger.addEventListener('blur', hide);
      this.el.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.close(); });
    }
    open() {
      if (!this.panel.matches(':popover-open')) this.panel.showPopover();
      MG.place(this.trigger, this.panel, { side: this.panel.dataset.side || 'bottom', align: this.panel.dataset.align || 'start', gap: 8 });
    }
    close() { if (this.panel.matches(':popover-open')) this.panel.hidePopover(); }
  }
  HoverCard.register('hovercard');

  /* ======================= DatePicker ======================= */
  const MONTHS = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
  const DOW = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const parse = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const ru = (d) => `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  class DatePicker extends Component {
    init() {
      this.input = this.el.querySelector('input');
      this.panel = this.el.querySelector('.mg-calendar');
      this.range = this.el.hasAttribute('data-range');
      this.min = parse(this.el.dataset.min);
      this.max = parse(this.el.dataset.max);
      this.input.readOnly = true;
      const val = this.input.dataset.value || '';
      const [a, b] = val.split('/');
      this.start = parse(a);
      this.end = this.range ? parse(b) : null;
      this.view = new Date((this.start || new Date()).getFullYear(), (this.start || new Date()).getMonth(), 1);
      this.api = MG.bindPopover(this.input, this.panel, { onBeforeOpen: () => this.render() });
      this.input.setAttribute('aria-haspopup', 'dialog');
      this.panel.setAttribute('role', 'dialog');
      this.panel.setAttribute('aria-label', this.range ? 'Выбор периода' : 'Выбор даты');
      this.input.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); this.api.open(); } });
      this.panel.addEventListener('click', (e) => this.onClick(e));
      this.panel.addEventListener('pointerover', (e) => { const d = e.target.closest('[data-date]'); if (d && this.range && this.start && !this.end) this.preview(parse(d.dataset.date)); });
      this.show();
    }
    show() {
      const t = this.start ? (this.range && this.end ? `${ru(this.start)} — ${ru(this.end)}` : ru(this.start)) : '';
      this.input.value = t;
      this.input.dataset.value = this.start ? (this.range ? `${iso(this.start)}/${this.end ? iso(this.end) : ''}` : iso(this.start)) : '';
    }
    disabled(d) { return (this.min && d < this.min) || (this.max && d > this.max); }
    render() {
      const y = this.view.getFullYear(), m = this.view.getMonth();
      const first = (new Date(y, m, 1).getDay() + 6) % 7;
      const today = iso(new Date());
      let cells = '';
      for (let i = 0; i < 42; i++) {
        const d = addDays(new Date(y, m, 1), i - first);
        const k = iso(d);
        const sel = (this.start && k === iso(this.start)) || (this.end && k === iso(this.end));
        const inR = this.range && this.start && this.end && d > this.start && d < this.end;
        cells += `<button type="button" class="mg-calendar__day" data-date="${k}" ${d.getMonth() !== m ? 'data-out' : ''} ${k === today ? 'data-today' : ''} ${inR ? 'data-in-range' : ''} aria-selected="${!!sel}" ${this.disabled(d) ? 'disabled' : ''}>${d.getDate()}</button>`;
      }
      const presets = this.range && this.el.hasAttribute('data-presets')
        ? `<div class="mg-calendar__presets">${[['today', 'Сегодня'], ['7', '7 дней'], ['30', '30 дней'], ['month', 'Этот месяц']].map(([k, l]) => `<button type="button" class="mg-btn mg-btn--sm" data-preset="${k}">${l}</button>`).join('')}</div>` : '';
      this.panel.innerHTML = `<div class="mg-calendar__head"><button type="button" class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" data-nav="-1" aria-label="Предыдущий месяц">${ic('chevron-left')}</button><div class="mg-calendar__title" aria-live="polite">${MONTHS[m]} ${y}</div><button type="button" class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" data-nav="1" aria-label="Следующий месяц">${ic('chevron-right')}</button></div><div class="mg-calendar__grid">${DOW.map((x) => `<div class="mg-calendar__dow">${x}</div>`).join('')}${cells}</div>${presets}`;
    }
    preview(d) {
      const [a, b] = d < this.start ? [d, this.start] : [this.start, d];
      this.panel.querySelectorAll('[data-date]').forEach((n) => { const x = parse(n.dataset.date); n.toggleAttribute('data-in-range', x > a && x < b); });
    }
    commit() {
      this.show();
      this.emit('date', { start: this.start ? iso(this.start) : null, end: this.end ? iso(this.end) : null });
      this.input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    onClick(e) {
      const nav = e.target.closest('[data-nav]');
      if (nav) { this.view = new Date(this.view.getFullYear(), this.view.getMonth() + +nav.dataset.nav, 1); this.render(); return; }
      const pr = e.target.closest('[data-preset]');
      if (pr) {
        const now = new Date(); const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const k = pr.dataset.preset;
        this.end = t;
        this.start = k === 'today' ? t : k === 'month' ? new Date(t.getFullYear(), t.getMonth(), 1) : addDays(t, -(+k - 1));
        this.view = new Date(this.start.getFullYear(), this.start.getMonth(), 1);
        this.commit(); this.api.close(); return;
      }
      const day = e.target.closest('[data-date]');
      if (!day || day.disabled) return;
      const d = parse(day.dataset.date);
      if (!this.range) { this.start = d; this.commit(); this.api.close(); return; }
      if (!this.start || this.end) { this.start = d; this.end = null; this.render(); }
      else { if (d < this.start) { this.end = this.start; this.start = d; } else this.end = d; this.commit(); this.api.close(); }
    }
  }
  DatePicker.register('datepicker');

  /* ======================= Dropzone ======================= */
  const fmtSize = (b) => (b < 1024 ? b + ' Б' : b < 1048576 ? (b / 1024).toFixed(1).replace('.', ',') + ' КБ' : (b / 1048576).toFixed(1).replace('.', ',') + ' МБ');
  class Dropzone extends Component {
    init() {
      this.input = this.el.querySelector('input[type="file"]');
      this.body = this.el.querySelector('.mg-dropzone__body');
      this.list = this.el.querySelector('.mg-files');
      this.maxSize = (+this.el.dataset.maxSize || 0) * 1048576;
      this.maxFiles = +this.el.dataset.maxFiles || (this.input.multiple ? Infinity : 1);
      this.accept = (this.input.accept || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
      this.files = [];
      this.body.tabIndex = 0;
      this.body.setAttribute('role', 'button');
      this.body.addEventListener('click', () => this.input.click());
      this.body.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.input.click(); } });
      this.input.addEventListener('change', () => { this.take(Array.from(this.input.files), true); });
      ['dragenter', 'dragover'].forEach((t) => this.el.addEventListener(t, (e) => { e.preventDefault(); this.el.setAttribute('data-drag', ''); }));
      ['dragleave', 'drop'].forEach((t) => this.el.addEventListener(t, (e) => { e.preventDefault(); if (t === 'drop' || !this.el.contains(e.relatedTarget)) this.el.removeAttribute('data-drag'); }));
      this.el.addEventListener('drop', (e) => this.take(Array.from(e.dataTransfer.files)));
      this.list.addEventListener('click', (e) => { const b = e.target.closest('[data-file-remove]'); if (b) this.remove(+b.dataset.fileRemove); });
    }
    ok(f) {
      if (this.accept.length && !this.accept.some((a) => (a.startsWith('.') ? f.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? f.type.startsWith(a.slice(0, -1)) : f.type === a))) return 'Недопустимый тип файла';
      if (this.maxSize && f.size > this.maxSize) return 'Больше ' + fmtSize(this.maxSize);
      return '';
    }
    take(incoming, fromInput) {
      const rejected = [];
      incoming.forEach((f) => {
        const err = this.ok(f) || (this.files.length >= this.maxFiles ? 'Лимит файлов' : '');
        if (err) rejected.push({ file: f, error: err }); else this.files.push(f);
      });
      if (this.maxFiles === 1 && this.files.length > 1) this.files = this.files.slice(-1);
      this.sync(fromInput);
      this.render(rejected);
      if (rejected.length) this.emit('reject', { rejected });
      this.emit('files', { files: [...this.files] });
    }
    remove(i) { this.files.splice(i, 1); this.sync(); this.render([]); this.emit('files', { files: [...this.files] }); }
    sync() {
      try { const dt = new DataTransfer(); this.files.forEach((f) => dt.items.add(f)); this.input.files = dt.files; } catch (e) { /* старые браузеры */ }
    }
    render(rejected) {
      this.list.innerHTML = this.files.map((f, i) => `<li>${ic('inbox')}<span class="mg-files__name">${esc(f.name)}</span><span class="mg-files__meta">${fmtSize(f.size)}</span><button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" type="button" data-file-remove="${i}" aria-label="Убрать ${esc(f.name)}">${ic('x')}</button></li>`).join('')
        + rejected.map((r) => `<li data-error>${ic('alert-circle')}<span class="mg-files__name">${esc(r.file.name)}</span><span class="mg-files__meta">${esc(r.error)}</span></li>`).join('');
    }
  }
  Dropzone.register('dropzone');

  /* ======================= Command ======================= */
  class Command extends Component {
    init() {
      this.dlg = this.el;
      this.input = this.el.querySelector('.mg-command__search input');
      this.list = this.el.querySelector('.mg-command__list');
      this.list.setAttribute('role', 'listbox');
      this.items = Array.from(this.list.querySelectorAll('.mg-command__item'));
      this.items.forEach((it) => { it.setAttribute('role', 'option'); it.id = it.id || MG.uid('cmd'); it.tabIndex = -1; });
      this.empty = document.createElement('div');
      this.empty.className = 'mg-command__empty';
      this.empty.textContent = this.el.dataset.empty || 'Команды не найдены';
      this.empty.hidden = true;
      this.list.append(this.empty);
      this.input.setAttribute('role', 'combobox');
      this.input.setAttribute('aria-controls', this.list.id = this.list.id || MG.uid('cmdl'));
      this.input.setAttribute('aria-expanded', 'true');
      this.input.addEventListener('input', () => this.filter());
      this.input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); this.move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.move(-1); }
        else if (e.key === 'Enter') { e.preventDefault(); const it = this.vis()[this.active]; if (it) this.run(it); }
      });
      this.list.addEventListener('click', (e) => { const it = e.target.closest('.mg-command__item'); if (it) this.run(it); });
      this.list.addEventListener('pointermove', (e) => { const it = e.target.closest('.mg-command__item'); if (it) this.setActive(this.vis().indexOf(it), false); });
      const hot = (this.el.dataset.hotkey || '').toLowerCase();
      if (hot) {
        const key = hot.split('+').pop();
        document.addEventListener('keydown', (e) => {
          if (e.key.toLowerCase() === key && (hot.includes('mod') ? e.metaKey || e.ctrlKey : true)) { e.preventDefault(); this.dlg.open ? this.dlg.close() : MG.dialog.open(this.dlg); }
        });
      }
      new MutationObserver(() => { if (this.dlg.open) { this.input.value = ''; this.filter(); this.input.focus(); } }).observe(this.dlg, { attributes: true, attributeFilter: ['open'] });
      this.filter();
    }
    vis() { return this.items.filter((i) => !i.hidden); }
    filter() {
      const q = this.input.value.trim().toLowerCase();
      this.items.forEach((it) => { it.hidden = !!q && !(it.textContent + ' ' + (it.dataset.keywords || '')).toLowerCase().includes(q); });
      this.list.querySelectorAll('.mg-command__group').forEach((g) => {
        let n = g.nextElementSibling, any = false;
        while (n && !n.classList.contains('mg-command__group')) { if (n.classList.contains('mg-command__item') && !n.hidden) any = true; n = n.nextElementSibling; }
        g.hidden = !any;
      });
      this.empty.hidden = this.vis().length > 0;
      this.setActive(0);
    }
    setActive(i, scroll = true) {
      const v = this.vis();
      this.active = v.length ? Math.max(0, Math.min(i, v.length - 1)) : -1;
      this.items.forEach((it) => it.toggleAttribute('data-active', v[this.active] === it));
      if (v[this.active]) { this.input.setAttribute('aria-activedescendant', v[this.active].id); if (scroll) v[this.active].scrollIntoView({ block: 'nearest' }); }
    }
    move(d) { const n = this.vis().length; if (n) this.setActive((this.active + d + n) % n); }
    run(it) {
      this.emit('command', { value: it.dataset.value || it.textContent.trim(), item: it });
      this.dlg.close('command');
    }
  }
  Command.register('command');

  MG.init(document);
})();

export {};
