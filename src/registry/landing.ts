// @ts-nocheck
import { DOCS as D } from './registry';
import { esc } from '../kit/util';
import { logoSvg } from '../kit/logo/logo';

const split = (word) => [...word].map((ch, i) => `<span class="ln-ch" style="--i:${i}">${esc(ch)}</span>`).join('');

const screen = (title, body, o = {}) => `
  <article class="ln-screen mg-glass-2" data-parallax="${o.amp || 24}" style="--rot:${o.rot || 0}deg;--x:${o.x || 0}px;--y:${o.y || 0}px">
    <header><b>${title}</b>${o.badge || ''}</header>
    ${body}
  </article>`;

D.add({
  id: 'landing', type: 'doc', group: 'Старт', title: 'Старт', route: '/', wide: true, skipNav: true, fx: true, order: 0,
  keywords: 'презентация главная glass',
  render() {
    const comps = D.pages.filter((p) => p.type === 'component');
    const groups = [...new Set(comps.map((p) => p.group))];
    const cards = comps.map((p) => `
      <button class="ln-card mg-glass-1" type="button" data-card data-group="${esc(p.group)}" data-title="${esc(p.title)}" data-text="${esc(p.desc || '')}" data-href="${p.route}">
        <small>${esc(p.group)}</small><b>${esc(p.title)}</b>
      </button>`).join('');
    return `
    <div class="ln">
      <section class="ln-hero" id="start">
        <div class="ln-hero__copy">
          <div class="ln-mark">${logoSvg('mark', { height: 40, className: 'mg-logo--brand', title: 'MGC GROUP' })}</div>
          <h1>${split('GLASS')}</h1>
          <p>Интерфейсы для цеха: стеклянная глубина и читаемость терминала. ${comps.length} компонентов, две темы, три плотности.</p>
          <div class="ln-hero__actions">
            <a class="mg-btn mg-btn--primary mg-btn--lg" href="/docs/introduction">Открыть документацию</a>
            <a class="mg-btn mg-btn--lg" href="/components/button">Компоненты</a>
          </div>
        </div>
        <div class="ln-stage">
          <svg class="ln-line" viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 58 C 90 58 90 22 180 22 S 280 74 380 52 S 500 12 600 34 S 740 78 860 46 S 1000 18 1200 40" />
          </svg>
          <div class="ln-fan">
            ${screen('Терминал', `<p class="mg-mono">КЛ-22 · смена 2</p><p class="mg-mono">План 1 800 · факт 1 240</p><p class="mg-mono">Оператор на линии</p>`, { rot: -8, x: -220, y: 36, amp: 18 })}
            ${screen('Сводка', `<div class="mg-kpi"><span class="mg-kpi__label">OEE</span><span class="mg-kpi__value">87,4<small>%</small></span></div>`, { rot: -3, x: -70, y: 8, amp: 28, badge: '<span class="mg-badge" data-tone="ok" data-dot>ОК</span>' })}
            ${screen('Заявка', `<p>ПР-481 · пресс гидравлический</p><button class="mg-btn mg-btn--sm mg-btn--primary" type="button" data-mg-toast='{"title":"Заявка ПР-481 создана","tone":"ok"}'>Открыть</button>`, { rot: 2, x: 80, y: 18, amp: 16 })}
            ${screen('Вход', `<div class="mg-pin" data-mg="pin" data-length="4"><input type="hidden" name="pin"></div>`, { rot: 7, x: 210, y: 48, amp: 34 })}
          </div>
          <aside class="ln-chip mg-glass-3" data-parallax="20">
            <span class="mg-badge" data-tone="ok" data-dot>Работает</span>
            <b>КЛ-22</b>
            <span><strong data-live>148</strong> шт/мин · ОК</span>
          </aside>
        </div>
      </section>

      <div class="ln-marquee" aria-hidden="true">
        <div class="ln-marquee__track">
          <span>2 темы</span><span>3 плотности</span><span>${comps.length} компонентов</span><span>React</span><span>Vue 3</span><span>Vue 2</span><span>Liquid Glass</span><span>Терминал цеха</span>
          <span>2 темы</span><span>3 плотности</span><span>${comps.length} компонентов</span><span>React</span><span>Vue 3</span><span>Vue 2</span><span>Liquid Glass</span><span>Терминал цеха</span>
        </div>
      </div>

      <section class="ln-block" id="glass">
        <header class="ln-head"><h2>Стекло</h2><p>Слева плоский экран цеха, справа тот же экран на стекле кита. Потяните границу.</p></header>
        <div class="ln-compare" data-compare style="--cut:62%">
          <div class="ln-compare__plain">
            <b>Типовой MES</b>
            <p>ПР-114 · участок сборки</p>
            <p>OEE 87,4% · выпуск 1 240</p>
          </div>
          <div class="ln-compare__glass">
            <div class="mg-glass-2 ln-compare__card">
              <div class="mg-row mg-between"><b>Пресс гидравлический</b><span class="mg-badge" data-tone="ok" data-dot>Работает</span></div>
              <p class="mg-sub mg-mono">Участок сборки · ПР-114</p>
              <div class="mg-progress" style="--v:68%" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" aria-label="План смены"><i></i></div>
            </div>
          </div>
          <i class="ln-compare__bar"></i>
          <input type="range" min="12" max="88" value="62" aria-label="Граница сравнения типового MES и MGC Glass">
        </div>
      </section>

      <section class="ln-block ln-scene" id="shift" data-scene>
        <div class="ln-steps">
          <header class="ln-head"><h2>Смена оператора</h2><p>Телефон закреплён, экраны меняются по шагам. На узком экране он стоит колонкой.</p></header>
          <article data-step="0"><h3>Вход</h3><p>Четыре цифры PIN, без лишних полей.</p></article>
          <article data-step="1"><h3>Заказ</h3><p>Линия КЛ-22, план смены и текущий такт.</p></article>
          <article data-step="2"><h3>Вердикт</h3><p>ОК или НОК. Красный остаётся тревогой, не кнопкой действия.</p></article>
          <article data-step="3"><h3>Итог</h3><p>Выпуск смены и открытые заявки.</p></article>
        </div>
        <div class="ln-phone mg-glass-3" data-phone>
          <div data-screen="0"><b>Вход</b><div class="mg-pin" data-mg="pin" data-length="4"><input type="hidden" name="pin-shift"></div></div>
          <div data-screen="1"><b>КЛ-22</b><p class="mg-mono">План 1 800</p><div class="mg-progress" style="--v:68%" role="progressbar" aria-label="План"><i></i></div></div>
          <div data-screen="2"><b>Деталь 441</b><div class="mg-row"><span class="mg-badge" data-tone="ok">ОК</span><span class="mg-badge" data-tone="err">НОК</span></div></div>
          <div data-screen="3"><b>Смена закрыта</b><p class="mg-mono">1 240 шт · 2 заявки</p></div>
        </div>
      </section>

      <section class="ln-block" id="themes">
        <header class="ln-head"><h2>Две темы, три плотности</h2><p>Системная следует за ОС. Тёмная — плоские серые, без цветного градиента.</p></header>
        <div class="ln-modes" data-modes>
          <div class="mg-seg" role="radiogroup" aria-label="Тема">
            <button type="button" data-set-theme="system" aria-checked="true">Системная</button>
            <button type="button" data-set-theme="light" aria-checked="false">Светлая</button>
            <button type="button" data-set-theme="dark" aria-checked="false">Тёмная</button>
          </div>
          <div class="mg-seg" role="radiogroup" aria-label="Плотность">
            <button type="button" data-set-density="comfortable" aria-checked="true">Комфорт</button>
            <button type="button" data-set-density="compact" aria-checked="false">Компакт</button>
            <button type="button" data-set-density="terminal" aria-checked="false">Терминал</button>
          </div>
          <div class="ln-live mg-glass-2">
            <div class="mg-row mg-between"><b>Линия КЛ-22</b><span class="mg-badge" data-tone="ok" data-dot>Работает</span></div>
            <p class="mg-sub">Плотность и тема меняют эту карточку вместе со страницей.</p>
            <button class="mg-btn mg-btn--primary" type="button">Принять смену</button>
          </div>
        </div>
      </section>

      <section class="ln-block" id="numbers">
        <div class="ln-nums">
          <div><b data-count="${comps.length}">0</b><span>компонентов</span></div>
          <div><b data-count="2">0</b><span>темы</span></div>
          <div><b data-count="3">0</b><span>плотности</span></div>
          <div><b data-count="4">0</b><span>способа подключения</span></div>
        </div>
      </section>

      <section class="ln-block" id="gallery">
        <header class="ln-head"><h2>Витрина</h2><p>Живой список компонентов. Карточка открывает описание и ведёт в документацию.</p></header>
        <div data-gallery>
          <div class="ln-filters" role="group" aria-label="Группы">
            <button type="button" data-filter="all" aria-pressed="true">Все</button>
            ${groups.map((g) => `<button type="button" data-filter="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('')}
          </div>
          <div class="ln-grid">${cards}</div>
        </div>
        <dialog class="ln-light mg-glass-3" id="ln-light" aria-label="Компонент">
          <button class="mg-btn mg-btn--ghost" type="button" data-light-prev>Назад</button>
          <div>
            <h3 data-light-title></h3>
            <p data-light-text></p>
            <a class="mg-btn mg-btn--primary" data-light-link href="/components/button">Документация</a>
          </div>
          <button class="mg-btn mg-btn--ghost" type="button" data-light-next>Дальше</button>
          <form method="dialog"><button class="mg-btn" type="submit">Закрыть</button></form>
        </dialog>
      </section>

      <section class="ln-block ln-end" id="platforms">
        <header class="ln-head"><h2>Один кит, четыре способа</h2><p>HTML, React, Vue 3 и Vue 2. Папка копируется в проект, отдельного пакета нет.</p></header>
        <div class="ln-platforms">
          <a class="mg-glass-1" href="/docs/installation"><b>HTML</b><span>Классы и data-mg</span></a>
          <a class="mg-glass-1" href="/docs/installation"><b>React</b><span>Компоненты и useMGEvent</span></a>
          <a class="mg-glass-1" href="/docs/vue"><b>Vue 3</b><span>Плагин и composables</span></a>
          <a class="mg-glass-1" href="/docs/vue"><b>Vue 2</b><span>Options и Composition</span></a>
        </div>
        <div class="ln-hero__actions">
          <a class="mg-btn mg-btn--primary mg-btn--lg" href="/docs/introduction">Открыть документацию</a>
          <a class="mg-btn mg-btn--lg" href="/docs/installation">Скопировать установку</a>
        </div>
      </section>

      <nav class="ln-dock mg-glass-3" data-dock aria-label="Разделы презентации">
        <a href="#start">Старт</a>
        <a href="#glass">Стекло</a>
        <a href="#shift">Смена</a>
        <a href="#themes">Темы</a>
        <a href="#gallery">Витрина</a>
        <a class="ln-dock__go" href="/docs/introduction">Документация</a>
        <button type="button" data-dock-top aria-label="Наверх">
          <svg class="ln-ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" /></svg>
          <span>↑</span>
        </button>
      </nav>
    </div>`;
  },
});
