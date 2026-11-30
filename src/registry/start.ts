// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
import { logoSvg } from '../kit/logo/logo';
/* Начало работы: введение, установка, токены, темизация */
  const H2 = (id, t) => `<h2 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h2>`;

  /* ===================== Введение ===================== */
  D.add({
    id: 'intro', type: 'doc', group: 'Начало работы', title: 'Введение', route: '/docs/introduction', wide: true, order: 0,
    render() {
      const comps = D.pages.filter((p) => p.type === 'component').length;
      const blocks = D.pages.filter((p) => p.type === 'block').length;
      return `
      <div class="dx-hero">
        <div class="dx-hero__logo">${logoSvg('horizontal', { height: 40 })}</div>
        <h1>MGC Glass</h1>
        <p class="dx-lead">Интерфейсы для цеха со стеклянной глубиной в духе Apple и читаемостью промышленного терминала. Стили и поведение кита работают на любой странице, документация собрана на Next.js.</p>
        <div class="dx-cta">
          <a class="mg-btn mg-btn--primary mg-btn--lg" href="/docs/installation">Начать ${ic('arrow-right')}</a>
          <a class="mg-btn mg-btn--lg" href="/components/button">Компоненты</a>
          <a class="mg-btn mg-btn--ghost mg-btn--lg" href="/blocks">Блоки</a>
        </div>
      </div>

      <div class="dx-stage" style="margin-top:var(--mg-s10);border-radius:var(--mg-r-xl);border:1px solid var(--mg-line);min-height:380px" data-bg="auto">
        <div class="dx-spec mg-glass-2">
          <div class="mg-row mg-between" style="align-items:flex-start;flex-wrap:nowrap">
            <div>
              <div style="font-weight:600;font-size:var(--mg-fs-lg)">Пресс гидравлический</div>
              <div class="mg-sub mg-mono" style="font-size:var(--mg-fs-sm)">Участок сборки · ПР-114</div>
            </div>
            <span class="mg-badge" data-tone="ok" data-dot>Работает</span>
          </div>
          <div class="dx-spec__kpis">
            <div class="mg-kpi"><span class="mg-kpi__label">OEE</span><span class="mg-kpi__value">87,4<small>%</small></span><span class="mg-kpi__delta" data-tone="ok">${ic('arrow-up')}2,1 п.п.</span></div>
            <div class="mg-kpi"><span class="mg-kpi__label">Выпуск</span><span class="mg-kpi__value">1 240<small>шт.</small></span><span class="mg-kpi__delta">План 1 800</span></div>
            <div class="mg-kpi"><span class="mg-kpi__label">Простой</span><span class="mg-kpi__value">12<small>мин</small></span><span class="mg-kpi__delta" data-tone="warn">${ic('arrow-up')}4 мин</span></div>
          </div>
          <div class="mg-stack" style="gap:6px">
            <div class="mg-row mg-between" style="font-size:var(--mg-fs-sm)"><span class="mg-sub">План смены</span><span class="mg-mono">68%</span></div>
            <div class="mg-progress" style="--v:68%" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" aria-label="План смены"><i></i></div>
          </div>
          <div class="mg-row">
            <button class="mg-btn mg-btn--primary" type="button" data-mg-toast='{"title":"Заявка ПР-481 создана","description":"Назначена бригаде Б","tone":"ok"}'>${ic('plus')} Открыть заявку</button>
            <button class="mg-btn mg-btn--ghost" type="button">История</button>
          </div>
        </div>
      </div>

      <div class="dx-prose">
        ${H2('printsipy', 'Принципы')}
        <dl class="dx-defs">
          <div><dt>Стекло с причиной</dt><dd>Размытие и блики только на контейнерах и оверлеях. Внутри таблиц и форм контраст максимальный, текст всегда читается.</dd></div>
          <div><dt>Красный значит тревога</dt><dd>Фирменный красный остаётся у знака бренда, остальные действия нейтральные, чтобы красный в цеху всегда означал аварию.</dd></div>
          <div><dt>Читается в цеху</dt><dd>Две темы, светлая и тёмная, плюс «Системная»: следует за настройкой ОС. Три плотности, включая терминальную для перчаток.</dd></div>
          <div><dt>Готов к пакету</dt><dd>Классовый JS без зависимостей и CSS на токенах. Имена <code>mg-*</code> и <code>--mg-*</code> уже такие, как будут в npm-пакете.</dd></div>
        </dl>

        ${H2('vnutri', 'Что внутри')}
        <p>Сейчас в ките <strong>${comps} компонентов</strong>, <strong>${blocks} блока</strong> с готовыми экранами MES, две темы (светлая и тёмная) и три плотности. Все страницы документации построены из самого кита.</p>
        <ul class="dx-list">
          <li><strong>Токены</strong> — цвет, стекло, шрифты, радиусы, тени, движение. <a class="mg-link" href="/docs/tokens">Открыть</a></li>
          <li><strong>Лаборатория стекла</strong> — настройка размытия и прозрачности вживую. <a class="mg-link" href="/docs/theming">Открыть</a></li>
          <li><strong>Поиск</strong> по всему киту: <span class="mg-kbd">Ctrl</span> <span class="mg-kbd">K</span> или <span class="mg-kbd">/</span></li>
        </ul>
      </div>`;
    },
  });

  /* ===================== Токены ===================== */
  const NEUTRAL = ['g0', 'g1', 'g2', 'g3', 'g5', 'g6', 'g7', 'g8', 'g9'];
  const BRAND = ['red', 'steel', 'ochre', 'sage', 'rose', 'slate', 'sand', 'olive', 'brick'];
  const SEM = [['ok', 'Успех'], ['warn', 'Внимание'], ['err', 'Ошибка'], ['info', 'Информация'], ['focus', 'Фокус']];
  D.add({
    id: 'tokens', type: 'doc', group: 'Начало работы', title: 'Токены', order: 40,
    render() {
      const sw = (v, label) => `<button class="dx-sw" type="button" data-mg-copy="var(--mg-${v})" aria-label="Копировать var(--mg-${v})"><i style="--c:var(--mg-${v})"></i><b>--mg-${v}</b><span data-val="${v}">${label || ''}</span></button>`;
      return `
      <header class="dx-head"><h1>Токены</h1><p class="dx-lead">Все значения кита лежат в <code>src/styles/tokens.css</code>. Компоненты читают только токены, поэтому тему можно сменить одним атрибутом.</p></header>
      <div class="dx-prose">
        ${H2('tsvet', 'Цвет')}
        <h3 id="neutral">Нейтрали</h3><div class="dx-swatches">${NEUTRAL.map((n) => sw(n)).join('')}</div>
        <h3 id="brand">Палитра MGC</h3><div class="dx-swatches">${BRAND.map((n) => sw(n)).join('')}</div>
        <p>Красный <code>--mg-red</code> используется только у знака бренда (<a class="mg-link" href="/docs/logo">логотип</a>). Для ошибок и аварий есть отдельный семантический токен.</p>
        <h3 id="semantic">Семантика</h3>
        <p>Меняется вместе с темой, поэтому значение подставляется по текущей теме.</p>
        <div class="dx-swatches">${SEM.map(([n, l]) => sw(n, l)).join('')}</div>

        ${H2('steklo', 'Стекло')}
        <p>Три уровня глубины. Чем выше слой, тем плотнее заливка и сильнее размытие: оверлей должен читаться на любом фоне.</p>
        <section class="dx-demo mg-glass-1"><div class="dx-stage" data-bg="auto"><div class="dx-glass-levels">
          <div class="mg-glass-1"><b>glass-1</b><small>Панели и контейнеры<br>blur 22px</small></div>
          <div class="mg-glass-2"><b>glass-2</b><small>Карточки и кнопки<br>blur 28px</small></div>
          <div class="mg-glass-3"><b>glass-3</b><small>Диалоги и меню<br>blur 44px</small></div>
        </div></div></section>
        ${D.codeBlock(`<div class="mg-glass-2">…</div>\n\n/* токены */\n--mg-glass-1 / -2 / -3   заливка\n--mg-blur-1 / -2 / -3    размытие\n--mg-sat                 насыщенность фона\n--mg-edge, --mg-edge-hi  граница и верхний блик\n--mg-sheen               диагональный блик`, 'css')}
        ${H2('tipografika', 'Типографика')}
        <p>IBM Plex Sans для текста, IBM Plex Mono только для кодов, идентификаторов и чисел. Цифры табличные.</p>
        <div class="dx-type">
          ${[['fs-4xl', 'Сводка смены', 600], ['fs-3xl', 'Реестр заявок', 600], ['fs-2xl', 'Пресс гидравлический', 600], ['fs-xl', 'Остановка сварочного робота', 600], ['fs-lg', 'Назначен дежурный наладчик', 400], ['fs-md', 'Участок сборки, бригада Б, смена 2', 400], ['fs-sm', 'Обновлено 14:32', 400], ['fs-xs', 'Подпись и служебный текст', 500]].map(([t, s, w]) => `<div><code>--mg-${t}</code><span style="font-size:var(--mg-${t});font-weight:${w};letter-spacing:${t === 'fs-4xl' || t === 'fs-3xl' ? '-.03em' : 'normal'};line-height:1.15">${s}</span></div>`).join('')}
          <div><code>--mg-mono</code><span class="mg-mono" style="font-size:var(--mg-fs-lg)">ПР-114 · КК-02 · 1 240 шт.</span></div>
        </div>

        ${H2('formy', 'Радиусы и тени')}
        <div class="dx-radii">${[['xs', 6], ['sm', 10], ['md', 14], ['lg', 20], ['xl', 28], ['pill', 999]].map(([n]) => `<div><i style="border-radius:var(--mg-r-${n})"></i>r-${n}</div>`).join('')}</div>
        <section class="dx-demo mg-glass-1"><div class="dx-stage" data-bg="auto"><div class="dx-glass-levels">
          ${[1, 2, 3].map((n) => `<div style="background:var(--mg-glass-2);border:1px solid var(--mg-edge);box-shadow:var(--mg-shadow-${n}),inset 0 1px 0 var(--mg-edge-hi)"><b>shadow-${n}</b><small>${['Лежит на фоне', 'Приподнято', 'Парит над страницей'][n - 1]}</small></div>`).join('')}
        </div></div></section>

        ${H2('dvizhenie', 'Движение')}
        <p>Основная кривая — экспоненциальный ease-out: быстрый старт, мягкая посадка. Пружинная кривая только для переключателей и галочек.</p>
        <div class="dx-api mg-glass-1"><div class="mg-table-wrap"><table><thead><tr><th>Токен</th><th>Значение</th><th>Где</th></tr></thead><tbody>
          <tr><td>--mg-ease</td><td>cubic-bezier(.22,1,.36,1)</td><td>оверлеи, вкладки, hover</td></tr>
          <tr><td>--mg-ease-spring</td><td>cubic-bezier(.34,1.4,.64,1)</td><td>switch, checkbox</td></tr>
          <tr><td>--mg-t-fast</td><td>140 мс</td><td>нажатие, hover</td></tr>
          <tr><td>--mg-t-base</td><td>240 мс</td><td>смена состояний</td></tr>
          <tr><td>--mg-t-slow</td><td>400 мс</td><td>панели, раскрытие</td></tr>
        </tbody></table></div></div>
        <p>При <code>prefers-reduced-motion</code> анимации отключаются глобально.</p>
      </div>`;
    },
    mount(el) {
      const cs = getComputedStyle(document.documentElement);
      el.querySelectorAll('[data-val]').forEach((s) => {
        if (s.textContent) return;
        s.textContent = cs.getPropertyValue('--mg-' + s.dataset.val).trim();
      });
      el.querySelectorAll('.dx-sw span[data-val]').forEach((s) => { if (['ok', 'warn', 'err', 'info', 'focus'].includes(s.dataset.val)) s.textContent = s.dataset.label || s.textContent; });
    },
  });

  /* ===================== Темизация + лаборатория стекла ===================== */
  const PRESETS = {
    apple: { blur: 28, sat: 170, op: 8.5, r: 20, edge: 13, label: 'Apple' },
    frosted: { blur: 60, sat: 120, op: 14, r: 20, edge: 18, label: 'Матовое' },
    clear: { blur: 14, sat: 210, op: 4, r: 28, edge: 24, label: 'Прозрачное' },
    flat: { blur: 0, sat: 100, op: 88, r: 8, edge: 40, label: 'Без стекла' },
  };
  D.add({
    id: 'theming', type: 'doc', group: 'Начало работы', title: 'Темизация', order: 50, keywords: 'темы лаборатория стекла blur',
    render() {
      return `
      <header class="dx-head"><h1>Темизация</h1><p class="dx-lead">Тема и плотность переключаются в один клик, а стекло настраивается шестью токенами. Попробуйте вживую.</p></header>
      <div class="dx-prose">
        ${H2('temy', 'Тема и плотность')}
        <div class="mg-row" style="gap:var(--mg-s6);margin-top:var(--mg-s4)">
          <div class="mg-field"><span class="mg-label" id="lbl-theme">Тема</span>
            <div class="mg-seg" role="radiogroup" aria-labelledby="lbl-theme" id="tm-theme">
              <label><input type="radio" name="tm-theme" value="system"><span>${ic('monitor')} Системная</span></label>
              <label><input type="radio" name="tm-theme" value="light"><span>${ic('sun')} Светлая</span></label>
              <label><input type="radio" name="tm-theme" value="dark"><span>${ic('moon')} Тёмная</span></label>
            </div></div>
          <div class="mg-field"><span class="mg-label" id="lbl-dens">Плотность</span>
            <div class="mg-seg" role="radiogroup" aria-labelledby="lbl-dens" id="tm-dens">
              <label><input type="radio" name="tm-dens" value="comfortable"><span>Обычная</span></label>
              <label><input type="radio" name="tm-dens" value="compact"><span>Компактная</span></label>
              <label><input type="radio" name="tm-dens" value="terminal"><span>Терминал</span></label>
            </div></div>
        </div>
        <p>«Системная» берёт тему из настройки ОС и переключается вместе с ней. «Терминал» увеличивает высоту всех элементов управления для работы в перчатках.</p>
        ${D.codeBlock(`<html data-theme="dark" data-density="terminal">`)}

        ${H2('laboratoriya', 'Лаборатория стекла')}
        <p>Меняйте параметры и копируйте токены. Лаборатория действует только внутри сцены, остальная страница не меняется.</p>
        <div class="dx-lab mg-glass-1">
          <div class="dx-lab__view" data-theme="dark" id="lab-view"><i></i><i></i><i></i>
            <div class="dx-lab__card mg-glass-2">
              <div class="mg-row mg-between" style="flex-wrap:nowrap"><b style="font-size:var(--mg-fs-lg)">Заявка ПР-481</b><span class="mg-badge" data-tone="warn" data-dot>В работе</span></div>
              <p class="mg-sub" style="font-size:var(--mg-fs-sm)">Остановка сварочного робота на участке сборки. Назначен дежурный наладчик, бригада Б.</p>
              <div class="mg-row"><button class="mg-btn mg-btn--primary mg-btn--sm" type="button">Принять</button><button class="mg-btn mg-btn--sm" type="button">Комментарий</button></div>
            </div>
          </div>
          <div class="dx-lab__ctl">
            <div class="mg-field"><span class="mg-label">Пресет</span>
              <div class="mg-seg" role="radiogroup" aria-label="Пресет" id="lab-presets" style="flex-wrap:wrap">${Object.entries(PRESETS).map(([k, v], i) => `<label><input type="radio" name="lab-p" value="${k}" ${i === 0 ? 'checked' : ''}><span style="padding:0 10px">${v.label}</span></label>`).join('')}</div></div>
            <label>Размытие<span><output id="o-blur">28 px</output></span><input class="mg-slider" type="range" min="0" max="80" value="28" id="c-blur" data-mg="slider"></label>
            <label>Насыщенность фона<span><output id="o-sat">170%</output></span><input class="mg-slider" type="range" min="100" max="260" value="170" id="c-sat" data-mg="slider"></label>
            <label>Непрозрачность заливки<span><output id="o-op">8,5%</output></span><input class="mg-slider" type="range" min="0" max="100" step=".5" value="8.5" id="c-op" data-mg="slider"></label>
            <label>Радиус<span><output id="o-r">20 px</output></span><input class="mg-slider" type="range" min="0" max="40" value="20" id="c-r" data-mg="slider"></label>
            <label>Яркость границы<span><output id="o-edge">13%</output></span><input class="mg-slider" type="range" min="0" max="60" value="13" id="c-edge" data-mg="slider"></label>
          </div>
          <div class="dx-lab__code dx-demo__code" id="lab-code"></div>
        </div>
        <p class="dx-sec-note">Контраст текста на стекле проверяйте после изменений: при непрозрачности ниже 6% на светлых фонах он падает.</p>

        ${H2('perekrytie', 'Переопределение токенов')}
        <p>Свою тему можно собрать, переопределив токены в нужной области. Например, для виджета на экране оператора:</p>
        ${D.codeBlock(`.station-panel{\n  --mg-glass-2:rgba(255,255,255,.14);\n  --mg-blur-2:36px;\n  --mg-r-lg:16px;\n}`, 'css')}
      </div>`;
    },
    mount(el) {
      const $ = (s) => el.querySelector(s);
      const sync = () => {
        el.querySelectorAll('#tm-theme input').forEach((i) => { i.checked = i.value === MG.theme.get(); });
        el.querySelectorAll('#tm-dens input').forEach((i) => { i.checked = i.value === MG.density.get(); });
      };
      sync();
      el.querySelector('#tm-theme').addEventListener('change', (e) => { MG.theme.set(e.target.value); sync(); });
      el.querySelector('#tm-dens').addEventListener('change', (e) => { MG.density.set(e.target.value); sync(); });

      const view = $('#lab-view');
      const state = { ...PRESETS.apple };
      const fmt = (n) => String(n).replace('.', ',');
      const apply = () => {
        const a = state.op / 100, e = state.edge / 100;
        view.style.setProperty('--mg-blur-2', state.blur + 'px');
        view.style.setProperty('--mg-sat', state.sat + '%');
        view.style.setProperty('--mg-glass-2', `rgba(255,255,255,${a})`);
        view.style.setProperty('--mg-r-lg', state.r + 'px');
        view.style.setProperty('--mg-edge', `rgba(255,255,255,${e})`);
        $('#o-blur').textContent = state.blur + ' px';
        $('#o-sat').textContent = state.sat + '%';
        $('#o-op').textContent = fmt(state.op) + '%';
        $('#o-r').textContent = state.r + ' px';
        $('#o-edge').textContent = state.edge + '%';
        const code = `:root{\n  --mg-blur-2: ${state.blur}px;\n  --mg-sat: ${state.sat}%;\n  --mg-glass-2: rgba(255,255,255,${+a.toFixed(3)});\n  --mg-r-lg: ${state.r}px;\n  --mg-edge: rgba(255,255,255,${+e.toFixed(2)});\n}`;
        $('#lab-code').innerHTML = `<button class="mg-btn mg-btn--sm mg-btn--ghost dx-copy" type="button" data-mg-copy="${esc(code)}">${ic('copy')}<span data-label>Копировать токены</span></button><pre class="dx-pre"><code>${code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(--mg-[\w-]+)/g, '<span class="tk-attr">$1</span>').replace(/(rgba\([^)]*\)|[\d.]+(?:px|%))/g, '<span class="tk-num">$1</span>')}</code></pre>`;
      };
      const bind = (id, key) => $(id).addEventListener('input', (e) => { state[key] = +e.target.value; apply(); $('#lab-presets').querySelectorAll('input').forEach((i) => { i.checked = false; }); });
      bind('#c-blur', 'blur'); bind('#c-sat', 'sat'); bind('#c-op', 'op'); bind('#c-r', 'r'); bind('#c-edge', 'edge');
      $('#lab-presets').addEventListener('change', (e) => {
        Object.assign(state, PRESETS[e.target.value]);
        [['blur', '#c-blur'], ['sat', '#c-sat'], ['op', '#c-op'], ['r', '#c-r'], ['edge', '#c-edge']].forEach(([k, id]) => { const s = $(id); s.value = state[k]; s.dispatchEvent(new Event('input')); });
        $('#lab-presets').querySelectorAll('input').forEach((i) => { i.checked = i.value === e.target.value; });
      });
      apply();
    },
  });
