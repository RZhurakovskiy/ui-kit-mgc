// @ts-nocheck
import { DOCS as D } from './registry';
import { ic } from '../kit/util';
import { logoSvg } from '../kit/logo/logo';
/* Компоненты каркаса и обратной связи: боковое меню, шапка, нижнее меню, FAB, загрузка, счётчик, разделитель, подтверждение */

/** Демо-скрипт: клик по пункту переносит aria-current (в реальном приложении это делает роутер). */
const NAV_JS = `<script>(function(r){r.addEventListener('click',function(e){var a=e.target.closest('[href="#!"]');if(!a)return;e.preventDefault();var g=a.closest('nav,.mg-bottomnav');if(!g)return;g.querySelectorAll('[aria-current]').forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','page')})})(document.currentScript.parentElement)</script>`;

const sidebar = (id: string, o: { collapsed?: boolean; persist?: boolean } = {}) => `
  <aside class="mg-sidebar mg-glass-1" id="${id}" data-mg="sidebar" data-collapsed="${!!o.collapsed}"${o.persist ? ` data-persist="${id}"` : ''} style="height:460px">
    <div class="mg-sidebar__head">
      <a class="mg-sidebar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('horizontal', { height: 20, className: 'mg-sidebar__logo' })}${logoSvg('mark', { height: 26, className: 'mg-sidebar__mark mg-logo--brand' })}</a>
      <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" type="button" data-sidebar-toggle aria-expanded="${!o.collapsed}" aria-label="Свернуть меню">${ic('panel-left')}</button>
    </div>
    <nav class="mg-sidebar__nav" aria-label="Основная навигация">
      <div class="mg-sidebar__group">
        <div class="mg-sidebar__label">Производство</div>
        <a class="mg-sidebar__item" href="#!" aria-current="page">${ic('gauge')}<span class="mg-sidebar__text">Сводка смены</span></a>
        <a class="mg-sidebar__item" href="#!">${ic('factory')}<span class="mg-sidebar__text">Линии</span><span class="mg-sidebar__count">12</span></a>
        <a class="mg-sidebar__item" href="#!">${ic('clipboard')}<span class="mg-sidebar__text">Заказы</span></a>
      </div>
      <div class="mg-sidebar__group">
        <div class="mg-sidebar__label">Обслуживание</div>
        <a class="mg-sidebar__item" href="#!">${ic('wrench')}<span class="mg-sidebar__text">Заявки на ремонт</span><span class="mg-sidebar__count" data-tone="err">3</span></a>
        <a class="mg-sidebar__item" href="#!">${ic('layers')}<span class="mg-sidebar__text">Склад запчастей</span></a>
        <a class="mg-sidebar__item" href="#!">${ic('bell')}<span class="mg-sidebar__text">Уведомления</span></a>
      </div>
    </nav>
    <div class="mg-sidebar__foot">
      <div class="mg-sidebar__user"><span class="mg-avatar mg-avatar--sm">ИП</span><div class="mg-sidebar__who"><b>Иван Петров</b><small>Мастер участка</small></div></div>
    </div>
  </aside>`;

const appShell = (inner: string) => `<div style="display:flex;gap:var(--mg-s3);width:100%;align-items:stretch" data-demo-shell>${inner}${NAV_JS}</div>`;

D.add({
  id: 'sidebar', type: 'component', group: 'Навигация', title: 'Боковое меню', name: 'Sidebar', cls: '.mg-sidebar', js: 'sidebar', isNew: true, order: 2, keywords: 'сайдбар боковая панель навигация меню sidebar nav вложенное подменю',
  desc: 'Основная навигация приложения. Сворачивается в узкую рейку с подсказками, запоминает состояние и на телефоне превращается в выезжающую панель.',
  examples: [
    { title: 'Раскрытое меню', layout: 'block', html: appShell(`${sidebar('sb-open')}<div class="mg-glass-1" style="flex:1;min-width:0;border-radius:var(--mg-r-lg);display:grid;place-content:center;color:var(--mg-faint);font-size:var(--mg-fs-md)">Область содержимого</div>`) },
    { title: 'Свёрнутое меню с запоминанием', layout: 'block', html: appShell(`${sidebar('sb-rail', { collapsed: true, persist: true })}<div class="mg-glass-1" style="flex:1;min-width:0;border-radius:var(--mg-r-lg);display:grid;place-content:center;color:var(--mg-faint);font-size:var(--mg-fs-md);text-align:center;padding:var(--mg-s4)">Наведите на значок, чтобы увидеть подпись.<br>Состояние сохраняется в <code>localStorage</code>.</div>`) },
    { title: 'С вложенными пунктами', desc: 'В узкой рейке группа открывается панелью справа.', layout: 'block', html: appShell(`
      <aside class="mg-sidebar mg-glass-1" data-mg="sidebar" data-collapsed="false" style="height:460px">
        <div class="mg-sidebar__head">
          <a class="mg-sidebar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('horizontal', { height: 20, className: 'mg-sidebar__logo' })}${logoSvg('mark', { height: 26, className: 'mg-sidebar__mark mg-logo--brand' })}</a>
          <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" type="button" data-sidebar-toggle aria-expanded="true" aria-label="Свернуть меню">${ic('panel-left')}</button>
        </div>
        <nav class="mg-sidebar__nav" aria-label="Основная навигация">
          <div class="mg-sidebar__branch" data-open>
            <button class="mg-sidebar__item" type="button" data-sidebar-sub aria-expanded="true">${ic('factory')}<span class="mg-sidebar__text">Производство</span>${ic('chevron-down')}</button>
            <div class="mg-sidebar__sub mg-glass-3">
              <a class="mg-sidebar__item" href="#!" aria-current="page"><span class="mg-sidebar__text">Сводка смены</span></a>
              <a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Линии</span></a>
              <a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Заказы</span></a>
            </div>
          </div>
          <div class="mg-sidebar__branch">
            <button class="mg-sidebar__item" type="button" data-sidebar-sub aria-expanded="false">${ic('wrench')}<span class="mg-sidebar__text">Обслуживание</span>${ic('chevron-down')}</button>
            <div class="mg-sidebar__sub mg-glass-3">
              <a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Заявки на ремонт</span></a>
              <a class="mg-sidebar__item" href="#!"><span class="mg-sidebar__text">Склад запчастей</span></a>
            </div>
          </div>
        </nav>
      </aside>
      <div class="mg-glass-1" style="flex:1;min-width:0;border-radius:var(--mg-r-lg);display:grid;place-content:center;color:var(--mg-faint);font-size:var(--mg-fs-md)">Сверните меню и нажмите значок группы</div>`) },
  ],
  usage: `<aside class="mg-sidebar mg-glass-1" data-mg="sidebar" data-collapsed="false" data-persist="main" data-responsive id="app-nav">\n  <div class="mg-sidebar__head">\n    <a class="mg-sidebar__brand" href="/">\n      <svg class="mg-logo mg-sidebar__logo">…горизонтальный логотип…</svg>\n      <svg class="mg-logo mg-sidebar__mark mg-logo--brand">…знак…</svg>\n    </a>\n    <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" data-sidebar-toggle aria-label="Свернуть меню">…</button>\n  </div>\n  <nav class="mg-sidebar__nav">\n    <div class="mg-sidebar__group">\n      <div class="mg-sidebar__label">Производство</div>\n      <a class="mg-sidebar__item" href="/lines" aria-current="page"><svg class="mg-ic">…</svg><span class="mg-sidebar__text">Линии</span><span class="mg-sidebar__count">12</span></a>\n    </div>\n  </nav>\n  <div class="mg-sidebar__foot">…</div>\n</aside>\n\n<!-- на телефоне открывается кнопкой в шапке -->\n<button class="mg-btn mg-btn--icon" data-mg-sidebar-open="#app-nav" aria-label="Меню">…</button>`,
  api: [
    ['data-collapsed="true | false"', 'атрибут', 'Состояние: раскрыто или узкая рейка (72 px). Меняется кнопкой <code>data-sidebar-toggle</code>.'],
    ['data-persist="имя"', 'атрибут', 'Запоминает состояние в <code>localStorage</code> под ключом <code>mg:sidebar-имя</code>.'],
    ['data-responsive', 'атрибут', 'На экране уже 768 px меню становится выезжающей панелью с затемнением. Открывается кнопкой с <code>data-mg-sidebar-open="#id"</code>.'],
    ['data-sidebar-toggle', 'атрибут', 'Кнопка свёртывания. На телефоне закрывает панель.'],
    ['aria-current="page"', 'атрибут', 'Текущий пункт: подсвечивается и получает полоску слева.'],
    ['data-sidebar-sub', 'атрибут', 'Кнопка группы с вложенными пунктами. В рейке открывает панель справа.'],
    ['mg:submenu', 'событие', '<code>detail.open</code>: вложенная группа раскрыта или закрыта.'],
    ['mg:collapse', 'событие', '<code>detail.collapsed</code>: меню свёрнуто или раскрыто.'],
    ['mg:toggle', 'событие', '<code>detail.open</code>: выезжающая панель открылась или закрылась.'],
    ['--mg-sidebar-w, --mg-sidebar-rail', 'токен', 'Ширина раскрытого меню (248 px) и рейки (72 px).'],
  ],
  a11y: [['nav', 'Пункты лежат в <nav> с aria-label'], ['aria-expanded', 'Кнопка свёртывания отражает состояние'], ['aria-current', 'Текущий раздел помечается так же, как у хлебных крошек'], ['Esc', 'Закрывает выезжающую панель на телефоне'], ['Подсказки', 'В свёрнутом виде подпись пункта показывается подсказкой справа']],
  tokens: ['--mg-glass-1', '--mg-r-lg', '--mg-hover', '--mg-press', '--mg-sidebar-w', '--mg-sidebar-rail'],
});

const navLinks = `
  <a href="#!"><b>Линии</b><span>12 в работе</span></a>
  <a href="#!"><b>Заказы</b><span>Очередь смены</span></a>
  <a href="#!"><b>Заявки на ремонт</b><span>3 аварии</span></a>`;

D.add({
  id: 'navbar', type: 'component', group: 'Навигация', title: 'Панель навигации', name: 'Navbar', cls: '.mg-navbar', js: 'navbar', isNew: true, order: 1, keywords: 'навбар меню логотип шапка выпадающее вложенное navbar',
  desc: 'Верхняя панель приложения. Простой ряд ссылок или разделы с выпадающими пунктами. На телефоне оба варианта открываются кнопкой меню.',
  examples: [
    { title: 'С логотипом', layout: 'block', html: `
      <header class="mg-navbar mg-glass-1" data-mg="navbar" style="width:100%">
        <a class="mg-navbar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('horizontal', { height: 20 })}</a>
        <nav class="mg-navbar__menu" aria-label="Разделы">
          <a href="#!" aria-current="page">Сводка</a><a href="#!">Линии</a><a href="#!">Заказы</a><a href="#!">Ремонт</a>
        </nav>
        <div class="mg-navbar__actions">
          <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" aria-label="Поиск">${ic('search')}</button>
          <span class="mg-avatar mg-avatar--sm">ИП</span>
        </div>
        ${NAV_JS}
      </header>` },
    { title: 'С выпадающими пунктами', layout: 'block', html: `
      <header class="mg-navbar mg-glass-1" data-mg="navbar" style="width:100%">
        <a class="mg-navbar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('horizontal', { height: 20 })}</a>
        <nav class="mg-navbar__menu" aria-label="Разделы">
          <a href="#!" aria-current="page">Сводка</a>
          <div class="mg-navbar__item" data-navbar-menu>
            <button type="button">${ic('factory')} Производство ${ic('chevron-down')}</button>
            <div class="mg-navbar__panel mg-glass-3" popover><div class="mg-navbar__label">Цех</div>${navLinks}</div>
          </div>
          <div class="mg-navbar__item" data-navbar-menu>
            <button type="button">${ic('layers')} Склад ${ic('chevron-down')}</button>
            <div class="mg-navbar__panel mg-glass-3" popover><a href="#!"><b>Запчасти</b><span>Остатки</span></a><a href="#!"><b>Поставки</b><span>На этой неделе</span></a></div>
          </div>
        </nav>
        <div class="mg-navbar__actions"><span class="mg-avatar mg-avatar--sm">ИП</span></div>
        <button class="mg-btn mg-btn--ghost mg-btn--icon mg-navbar__burger" type="button" data-navbar-open aria-label="Меню">${ic('menu')}</button>
        <dialog class="mg-dialog mg-navbar__drawer mg-glass-3" data-side="left" aria-label="Меню">
          <a href="#!">Сводка</a>
          <button class="mg-btn" type="button" data-navbar-sub aria-expanded="true">Производство ${ic('chevron-down')}</button>
          <div class="mg-navbar__sub">${navLinks}</div>
          <button class="mg-btn mg-btn--ghost" type="button" data-mg-close>Закрыть</button>
        </dialog>
      </header>` },
    { title: 'Как на телефоне', desc: 'Кнопка меню открывает ту же панель, что появится на экране уже 768 px.', layout: 'block', html: `
      <header class="mg-navbar mg-glass-1" data-mg="navbar" data-force-burger style="width:min(100%,420px);margin-inline:auto">
        <button class="mg-btn mg-btn--ghost mg-btn--icon mg-navbar__burger" type="button" data-navbar-open aria-label="Меню">${ic('menu')}</button>
        <a class="mg-navbar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('mark', { height: 22, className: 'mg-logo--brand' })}</a>
        <div class="mg-navbar__actions"><span class="mg-avatar mg-avatar--sm">ИП</span></div>
        <dialog class="mg-dialog mg-navbar__drawer mg-glass-3" data-side="left" aria-label="Меню">
          <a href="#!">Сводка</a><a href="#!">Линии</a><a href="#!">Заказы</a>
          <button class="mg-btn mg-btn--ghost" type="button" data-mg-close>Закрыть</button>
        </dialog>
      </header>` },
  ],
  usage: `<header class="mg-navbar mg-glass-1" data-mg="navbar">\n  <a class="mg-navbar__brand" href="/">…логотип…</a>\n  <nav class="mg-navbar__menu">\n    <a href="/" aria-current="page">Сводка</a>\n    <div class="mg-navbar__item" data-navbar-menu>\n      <button type="button">Производство</button>\n      <div class="mg-navbar__panel mg-glass-3" popover>\n        <a href="/lines"><b>Линии</b><span>12 в работе</span></a>\n      </div>\n    </div>\n  </nav>\n  <button class="mg-btn mg-btn--icon mg-navbar__burger" type="button" data-navbar-open aria-label="Меню">…</button>\n  <dialog class="mg-dialog mg-navbar__drawer mg-glass-3" data-side="left" aria-label="Меню">…те же ссылки…</dialog>\n</header>`,
  api: [
    ['data-navbar-menu', 'атрибут', 'Пункт с выпадающей панелью. Кнопка и <code>.mg-navbar__panel</code>.'],
    ['data-navbar-open', 'атрибут', 'Кнопка, которая открывает боковую панель на телефоне.'],
    ['data-navbar-sub', 'атрибут', 'В боковой панели: раскрывает вложенные ссылки.'],
    ['data-force-burger', 'атрибут', 'Всегда показывает кнопку меню. На сайте это делает ширина до 768 px.'],
  ],
  a11y: [['nav', 'Разделы лежат в <nav> с aria-label'], ['aria-expanded', 'Кнопка раздела и вложенная группа отражают состояние'], ['↓ и Esc', 'Открывают список и закрывают его'], ['Диалог', 'На телефоне меню это нативный dialog: фокус остаётся внутри']],
  tokens: ['--mg-glass-1', '--mg-glass-3', '--mg-hover', '--mg-press', '--mg-z-overlay'],
});

D.add({
  id: 'topbar', type: 'component', group: 'Навигация', title: 'Шапка приложения', name: 'Topbar', cls: '.mg-topbar', js: false, isNew: true, keywords: 'шапка навбар панель навигации navbar header',
  desc: 'Верхняя панель: логотип, разделы, поиск и действия пользователя. Может «прилипать» к верху при прокрутке.',
  examples: [
    { title: 'С разделами', layout: 'block', html: `
      <header class="mg-topbar mg-glass-1" style="width:100%">
        <a class="mg-topbar__brand" href="#!" aria-label="MGC GROUP">${logoSvg('horizontal', { height: 20 })}</a>
        <nav class="mg-topbar__nav" aria-label="Разделы">
          <a href="#!" aria-current="page">Сводка</a><a href="#!">Линии</a><a href="#!">Заказы</a><a href="#!">Ремонт</a>
        </nav>
        <span class="mg-topbar__spacer"></span>
        <div class="mg-topbar__actions">
          <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" aria-label="Поиск">${ic('search')}</button>
          <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" aria-label="Уведомления">${ic('bell')}</button>
          <span class="mg-avatar mg-avatar--sm">ИП</span>
        </div>
        ${NAV_JS}
      </header>` },
    { title: 'Заголовок экрана с действиями', layout: 'block', html: `
      <header class="mg-topbar mg-glass-1" style="width:100%">
        <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" aria-label="Меню">${ic('menu')}</button>
        <h1 class="mg-topbar__title">Линия КЛ-22</h1>
        <span class="mg-badge" data-tone="ok" data-dot>Работает</span>
        <span class="mg-topbar__spacer"></span>
        <div class="mg-topbar__actions">
          <button class="mg-btn" type="button">${ic('download')} Отчёт</button>
          <button class="mg-btn mg-btn--primary" type="button">${ic('plus')} Заявка</button>
        </div>
      </header>` },
  ],
  usage: `<header class="mg-topbar mg-glass-1" data-sticky>\n  <a class="mg-topbar__brand" href="/">…логотип…</a>\n  <nav class="mg-topbar__nav">\n    <a href="/" aria-current="page">Сводка</a>\n    <a href="/lines">Линии</a>\n  </nav>\n  <span class="mg-topbar__spacer"></span>\n  <div class="mg-topbar__actions">…</div>\n</header>`,
  api: [['data-sticky', 'атрибут', 'Шапка прилипает к верху окна при прокрутке.'], ['.mg-topbar__brand', 'класс', 'Логотип или название слева.'], ['.mg-topbar__nav', 'класс', 'Разделы. На узком экране прокручиваются по горизонтали.'], ['.mg-topbar__spacer', 'класс', 'Распорка: прижимает действия к правому краю.'], ['.mg-topbar__title', 'класс', 'Заголовок текущего экрана.']],
  a11y: [['header', 'Используйте элемент <header> для главной шапки'], ['nav', 'Разделы лежат в <nav> с aria-label'], ['aria-current', 'Помечает активный раздел']],
  tokens: ['--mg-glass-1', '--mg-r-lg', '--mg-hover', '--mg-press', '--mg-z-nav'],
});

D.add({
  id: 'bottomnav', type: 'component', group: 'Навигация', title: 'Нижнее меню', name: 'BottomNav', cls: '.mg-bottomnav', js: false, isNew: true,
  desc: 'Навигация для телефона и планшета: до пяти разделов под большой палец. В режиме «терминал» пункты становятся выше.',
  examples: [
    { title: 'Пять разделов', layout: 'block', html: `
      <div style="width:min(100%,400px);margin-inline:auto">
        <nav class="mg-bottomnav mg-glass-2" aria-label="Разделы">
          <a class="mg-bottomnav__item" href="#!" aria-current="page">${ic('home')}<span>Главная</span></a>
          <a class="mg-bottomnav__item" href="#!">${ic('factory')}<span>Линии</span></a>
          <a class="mg-bottomnav__item" href="#!">${ic('wrench')}<span>Ремонт</span><span class="mg-bottomnav__badge">3</span></a>
          <a class="mg-bottomnav__item" href="#!">${ic('bell')}<span>События</span></a>
          <a class="mg-bottomnav__item" href="#!">${ic('user')}<span>Профиль</span></a>
          ${NAV_JS}
        </nav>
      </div>` },
  ],
  usage: `<nav class="mg-bottomnav mg-glass-2" data-fixed aria-label="Разделы">\n  <a class="mg-bottomnav__item" href="/" aria-current="page"><svg class="mg-ic">…</svg><span>Главная</span></a>\n  <a class="mg-bottomnav__item" href="/repair"><svg class="mg-ic">…</svg><span>Ремонт</span><span class="mg-bottomnav__badge">3</span></a>\n</nav>`,
  api: [['data-fixed', 'атрибут', 'Закрепляет меню внизу окна, по центру, шириной до 560 px.'], ['.mg-bottomnav__badge', 'класс', 'Счётчик над значком пункта.'], ['aria-current="page"', 'атрибут', 'Активный раздел: светлая «капсула» под пунктом.']],
  a11y: [['nav', 'Меню лежит в <nav> с aria-label'], ['Размер цели', 'Пункт не ниже 56 px, в режиме терминала 72 px'], ['Подпись', 'У каждого значка есть текст: иконка не заменяет подпись']],
  tokens: ['--mg-glass-2', '--mg-r-xl', '--mg-raise', '--mg-z-nav'],
});

D.add({
  id: 'fab', type: 'component', group: 'Действия', title: 'Плавающая кнопка', name: 'FAB', cls: '.mg-fab', js: false, isNew: true,
  desc: 'Главное действие экрана, всегда под рукой: «Новая заявка», «Сканировать». Одна на экран.',
  examples: [
    { title: 'Круглая и с подписью', layout: 'start', html: `
      <button class="mg-fab" type="button" aria-label="Новая заявка">${ic('plus')}</button>
      <button class="mg-fab" type="button" data-extended>${ic('plus')} Новая заявка</button>
      <button class="mg-fab" type="button" data-tone="danger" data-extended>${ic('alert-triangle')} Авария</button>` },
    { title: 'Размеры', layout: 'start', html: `
      <button class="mg-fab" type="button" data-size="sm" aria-label="Добавить">${ic('plus')}</button>
      <button class="mg-fab" type="button" aria-label="Добавить">${ic('plus')}</button>
      <button class="mg-fab" type="button" data-size="lg" aria-label="Добавить">${ic('plus')}</button>` },
  ],
  usage: `<button class="mg-fab" data-fixed data-extended>\n  <svg class="mg-ic">…</svg> Новая заявка\n</button>`,
  api: [['data-extended', 'атрибут', 'Кнопка с подписью: овальная вместо круглой.'], ['data-size="sm | lg"', 'атрибут', 'Диаметр: 44, 56 (по умолчанию), 72 px.'], ['data-tone="danger"', 'атрибут', 'Красная: только для аварийных действий.'], ['data-fixed', 'атрибут', 'Закрепляет кнопку в правом нижнем углу окна.']],
  a11y: [['aria-label', 'Обязателен, если в кнопке только значок'], ['Размер цели', '56 px, в режиме терминала 72 px'], ['Количество', 'Одна плавающая кнопка на экран']],
  tokens: ['--mg-ink', '--mg-ink-inv', '--mg-err-solid', '--mg-z-nav'],
});

D.add({
  id: 'loading', type: 'component', group: 'Обратная связь', title: 'Спиннер и загрузка', name: 'Spinner / Loader', cls: '.mg-spinner', js: false, isNew: true, keywords: 'спиннер лоадер загрузка прелоадер индикатор spinner loader loading',
  desc: 'Спиннер для коротких операций, затемнение блока при обновлении данных и экран загрузки страницы со знаком MGC.',
  examples: [
    { title: 'Спиннер', layout: 'start', html: `
      <span class="mg-spinner" data-size="sm" role="status" aria-label="Загрузка"></span>
      <span class="mg-spinner" role="status" aria-label="Загрузка"></span>
      <span class="mg-spinner" data-size="lg" role="status" aria-label="Загрузка"></span>
      <span class="mg-spinner" data-size="lg" data-tone="ok" role="status" aria-label="Загрузка"></span>
      <span class="mg-spinner" data-size="lg" data-tone="muted" role="status" aria-label="Загрузка"></span>` },
    { title: 'В кнопке и в строке статуса', layout: 'start', html: `
      <button class="mg-btn mg-btn--primary" type="button" aria-busy="true" disabled><span class="mg-spinner" data-size="sm" data-tone="inverse"></span> Сохранение…</button>
      <button class="mg-btn" type="button" aria-busy="true" disabled><span class="mg-spinner" data-size="sm"></span> Синхронизация</button>
      <span class="mg-busy" role="status"><span class="mg-spinner" data-size="sm" data-tone="muted"></span> Получаем данные линии…</span>` },
    { title: 'Затемнение блока', layout: 'block', html: `
      <div class="mg-loading mg-glass-1" id="ld-demo" style="border-radius:var(--mg-r-lg);padding:var(--mg-s5);max-width:520px;margin-inline:auto" data-active>
        <div class="mg-row" style="justify-content:space-between"><b>Выработка линии КЛ-22</b><span class="mg-badge" data-tone="ok" data-dot>Работает</span></div>
        <div class="mg-stack" style="margin-top:var(--mg-s4)"><span class="mg-skeleton" style="width:80%"></span><span class="mg-skeleton" style="width:60%"></span><span class="mg-skeleton" style="width:70%"></span></div>
        <div class="mg-loading__veil" role="status"><span class="mg-spinner" data-size="lg"></span><span>Обновляем…</span></div>
      </div>
      <div class="mg-row" style="justify-content:center;margin-top:var(--mg-s3)"><button class="mg-btn mg-btn--sm" type="button" onclick="var b=document.getElementById('ld-demo');b.toggleAttribute('data-active')">Переключить</button></div>` },
    { title: 'Знак в кольце', layout: 'start', html: `
      <span class="mg-loader" role="status" aria-label="Загрузка">${logoSvg('mark', { className: 'mg-logo--brand' })}</span>` },
    { title: 'Экран загрузки страницы', desc: 'Занимает весь экран и закрывается сам через две секунды. В вашем приложении закройте его, когда данные готовы: <code>dialog.close()</code>. Esc тоже закрывает.', layout: 'start', html: `
      <button class="mg-btn" type="button" onclick="var p=document.getElementById('pl-demo');p.showModal();setTimeout(function(){p.close()},2000)">Показать экран загрузки</button>
      <dialog class="mg-pageloader" id="pl-demo" role="status" aria-label="Загрузка"><span class="mg-loader" data-size="lg">${logoSvg('mark', { className: 'mg-logo--brand' })}</span><span class="mg-pageloader__text">Загружаем рабочее место…</span></dialog>` },
  ],
  usage: `<span class="mg-spinner" role="status" aria-label="Загрузка"></span>\n\n<!-- блок с затемнением: добавьте data-active на время загрузки -->\n<section class="mg-loading" data-active>\n  …содержимое…\n  <div class="mg-loading__veil" role="status"><span class="mg-spinner"></span> Обновляем…</div>\n</section>\n\n<!-- экран загрузки страницы: dialog, открывается через showModal() -->\n<dialog class="mg-pageloader" id="page-loader" role="status" aria-label="Загрузка">\n  <span class="mg-loader">…знак MGC…</span>\n</dialog>\n<script>document.getElementById('page-loader').showModal()</script>`,
  api: [['data-size="sm | lg | xl"', 'атрибут', 'Спиннер: 16, 24 (по умолчанию), 40, 64 px. У <code>.mg-loader</code>: sm 48, по умолчанию 88, lg 128 px.'], ['data-tone="ok | err | muted | inverse"', 'атрибут', 'Цвет спиннера. <code>inverse</code> нужен на тёмной кнопке.'], ['.mg-loading[data-active]', 'класс', 'Показывает затемнение блока и блокирует клики по содержимому.'], ['dialog.mg-pageloader', 'класс', 'Экран на всю страницу. Открывайте через <code>showModal()</code>: так он в top layer и не зависит от родителей со стеклом. Вариант <code>div.mg-pageloader[hidden]</code> годится только если лежит прямо в <code>body</code>.']],
  a11y: [['role="status"', 'Скринридер объявит состояние без перевода фокуса'], ['aria-busy', 'Ставьте на кнопку или область, пока идёт загрузка'], ['prefers-reduced-motion', 'Вращение замедляется втрое']],
  tokens: ['--mg-ink', '--mg-line', '--mg-bg', '--mg-z-overlay'],
});

D.add({
  id: 'textarea', type: 'component', group: 'Формы', title: 'Текстовая область', name: 'Textarea', cls: 'textarea.mg-input', js: 'textarea', isNew: true,
  desc: 'Многострочное поле с живым счётчиком символов и автоматической высотой. Счётчик краснеет при превышении лимита.',
  examples: [
    { title: 'Со счётчиком', layout: 'block', html: `
      <div class="mg-field" data-mg="textarea" style="max-width:420px;margin-inline:auto">
        <label class="mg-label" for="ta-1">Комментарий к смене</label>
        <textarea class="mg-input" id="ta-1" rows="3" maxlength="120" placeholder="Что важно передать следующей смене">Линия КЛ-22 остановлена на 15 минут из-за замены ножа.</textarea>
        <div class="mg-field__foot"><span class="mg-hint">Не более 120 символов</span><span class="mg-counter" data-counter></span></div>
      </div>` },
    { title: 'Мягкий лимит и автовысота', layout: 'block', html: `
      <div class="mg-field" data-mg="textarea" style="max-width:420px;margin-inline:auto">
        <label class="mg-label" for="ta-2">Описание неисправности</label>
        <textarea class="mg-input" id="ta-2" rows="2" data-autosize data-max="60" placeholder="Поле растёт вместе с текстом. Лимит 60 можно превысить, но счётчик покраснеет."></textarea>
        <div class="mg-field__foot"><span class="mg-hint">Поле растёт вместе с текстом</span><span class="mg-counter" data-counter></span></div>
      </div>` },
  ],
  usage: `<div class="mg-field" data-mg="textarea">\n  <label class="mg-label" for="note">Комментарий</label>\n  <textarea class="mg-input" id="note" maxlength="120" data-autosize></textarea>\n  <div class="mg-field__foot"><span class="mg-hint">Подсказка</span><span class="mg-counter" data-counter></span></div>\n</div>`,
  api: [['maxlength', 'атрибут', 'Жёсткий лимит: браузер не даст ввести больше.'], ['data-max="N"', 'атрибут', 'Мягкий лимит: текст можно превысить, поле станет <code>aria-invalid</code>, счётчик покраснеет.'], ['data-autosize', 'атрибут', 'Высота подстраивается под текст до <code>data-max-height</code> (по умолчанию 320 px).'], ['data-counter', 'атрибут', 'Элемент, в который пишется «n / лимит».']],
  a11y: [['label', 'Поле всегда с подписью'], ['aria-invalid', 'Ставится при превышении мягкого лимита'], ['Счётчик', 'Цветом не ограничивается: число символов всегда выводится текстом']],
  tokens: ['--mg-field', '--mg-line', '--mg-warn', '--mg-err'],
});

D.add({
  id: 'divider', type: 'component', group: 'Данные', title: 'Разделитель', name: 'Divider', cls: '.mg-divider', js: false, isNew: true,
  desc: 'Тонкая линия между блоками: горизонтальная, вертикальная и с подписью.',
  examples: [
    { title: 'Горизонтальные', layout: 'block', html: `
      <div style="max-width:420px;margin-inline:auto">
        <p style="margin:0">Параметры линии</p>
        <hr class="mg-divider">
        <p style="margin:0">Расписание смен</p>
        <hr class="mg-divider" data-strong>
        <p style="margin:0">История остановок</p>
        <div class="mg-divider mg-divider--label" role="separator">или</div>
        <p style="margin:0">Импорт из файла</p>
      </div>` },
    { title: 'Вертикальный', layout: 'start', html: `
      <div class="mg-row" style="gap:0"><span>Линия КЛ-22</span><span class="mg-divider" data-orientation="vertical" role="separator" aria-orientation="vertical"></span><span>Смена 2</span><span class="mg-divider" data-orientation="vertical" role="separator" aria-orientation="vertical"></span><span>Мастер Петров</span></div>` },
  ],
  usage: `<hr class="mg-divider">\n<hr class="mg-divider" data-strong>\n<div class="mg-divider mg-divider--label" role="separator">или</div>\n<span class="mg-divider" data-orientation="vertical" role="separator" aria-orientation="vertical"></span>`,
  api: [['data-strong', 'атрибут', 'Более контрастная линия.'], ['data-orientation="vertical"', 'атрибут', 'Вертикальная линия высотой в строку текста.'], ['.mg-divider--label', 'класс', 'Линия с текстом посередине.']],
  a11y: [['<hr>', 'Горизонтальная линия по смыслу уже разделитель'], ['role="separator"', 'Нужен для <div> и <span>'], ['aria-orientation', 'Указывайте для вертикальных']],
  tokens: ['--mg-line', '--mg-line-strong'],
});

D.add({
  id: 'alertdialog', type: 'component', group: 'Оверлеи', title: 'Подтверждающий диалог', name: 'AlertDialog', cls: '.mg-dialog[role="alertdialog"]', js: true, jsMeta: 'data-mg-open', isNew: true,
  desc: 'Короткий вопрос перед опасным действием. Фон не закрывает диалог, а фокус сразу попадает на безопасную кнопку.',
  examples: [
    { title: 'Опасное действие', layout: 'start', html: `
      <button class="mg-btn mg-btn--danger" type="button" data-mg-open="#ad-delete">${ic('trash')} Удалить рецептуру</button>
      <dialog class="mg-dialog mg-glass-3" id="ad-delete" role="alertdialog" data-size="sm" data-static aria-labelledby="ad-delete-t" aria-describedby="ad-delete-d">
        <div class="mg-dialog__head" style="display:block">
          <span class="mg-dialog__icon" data-tone="err">${ic('alert-triangle')}</span>
          <h2 class="mg-dialog__title" id="ad-delete-t">Удалить рецептуру Р-118?</h2>
          <p class="mg-dialog__desc" id="ad-delete-d">Рецептура будет удалена вместе с историей версий. Заказы, уже запущенные по ней, продолжат выполняться.</p>
        </div>
        <div class="mg-dialog__foot">
          <button class="mg-btn" type="button" data-mg-close autofocus>Отмена</button>
          <button class="mg-btn mg-btn--danger" type="button" data-mg-close data-mg-toast='{"title":"Рецептура Р-118 удалена","tone":"err"}'>Удалить</button>
        </div>
      </dialog>` },
    { title: 'Предупреждение', layout: 'start', html: `
      <button class="mg-btn" type="button" data-mg-open="#ad-leave">Выйти без сохранения</button>
      <dialog class="mg-dialog mg-glass-3" id="ad-leave" role="alertdialog" data-size="sm" data-static aria-labelledby="ad-leave-t" aria-describedby="ad-leave-d">
        <div class="mg-dialog__head" style="display:block">
          <span class="mg-dialog__icon" data-tone="warn">${ic('info')}</span>
          <h2 class="mg-dialog__title" id="ad-leave-t">Есть несохранённые изменения</h2>
          <p class="mg-dialog__desc" id="ad-leave-d">Если выйти сейчас, правки в графике смен пропадут.</p>
        </div>
        <div class="mg-dialog__foot">
          <button class="mg-btn" type="button" data-mg-close>Выйти</button>
          <button class="mg-btn mg-btn--primary" type="button" data-mg-close autofocus>Остаться</button>
        </div>
      </dialog>` },
  ],
  usage: `<dialog class="mg-dialog mg-glass-3" id="confirm" role="alertdialog" data-size="sm" data-static\n        aria-labelledby="confirm-t" aria-describedby="confirm-d">\n  <div class="mg-dialog__head">\n    <span class="mg-dialog__icon" data-tone="err"><svg class="mg-ic">…</svg></span>\n    <h2 class="mg-dialog__title" id="confirm-t">Удалить?</h2>\n    <p class="mg-dialog__desc" id="confirm-d">Действие нельзя отменить.</p>\n  </div>\n  <div class="mg-dialog__foot">\n    <button class="mg-btn" data-mg-close autofocus>Отмена</button>\n    <button class="mg-btn mg-btn--danger" data-mg-close>Удалить</button>\n  </div>\n</dialog>`,
  api: [['role="alertdialog"', 'атрибут', 'Сообщает скринридеру, что требуется ответ пользователя.'], ['data-static', 'атрибут', 'Клик по фону диалог не закрывает.'], ['autofocus', 'атрибут', 'Ставьте на безопасную кнопку: «Отмена» для удаления, «Остаться» для выхода.'], ['.mg-dialog__icon[data-tone="err | warn"]', 'класс', 'Круглый значок над заголовком.']],
  a11y: [['role', 'alertdialog вместо dialog'], ['aria-describedby', 'Обязательно: описание читается сразу после заголовка'], ['autofocus', 'Фокус стартует на безопасном действии'], ['Esc', 'Закрывает диалог, это равно отмене']],
  tokens: ['--mg-glass-3', '--mg-err', '--mg-warn', '--mg-scrim'],
});
