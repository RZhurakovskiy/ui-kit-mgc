/* Начало работы: подключение кита к проекту. Все фрагменты кода проверены на чистых проектах
   Next.js 16 (App Router) и Vite 7 с TypeScript 5.9 в строгом режиме. */
import { DOCS as D } from './registry';
import { code } from './code';
import { ic } from '../kit/util';

const H2 = (id: string, t: string) => `<h2 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h2>`;
const table = (head: string[], rows: string[][]) =>
  `<div class="dx-api dx-api--text mg-glass-1"><div class="mg-table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div></div>`;

const ICON = { info: 'info', warn: 'alert-triangle', ok: 'check-circle' } as const;
const note = (tone: keyof typeof ICON, title: string, text: string) =>
  `<div class="mg-alert dx-note" data-tone="${tone}">${ic(ICON[tone])}<div><div class="mg-alert__title">${title}</div><div class="mg-alert__desc">${text}</div></div></div>`;

const head = (title: string, lead: string) => `<header class="dx-head"><h1>${title}</h1><p class="dx-lead">${lead}</p></header>`;

/* ======================= Общие фрагменты ======================= */

const TREE = `src/
  kit/
    index.ts
    types.ts, state.ts, toast.ts, util.ts, sprite.ts, theme-script.ts
    styles/        tokens.css, glass.css, base.css, components.css, layout.css, controls.css, wave2.css, logo.css, index.css
    runtime/       core.ts, components.ts, extra.ts, wave2.ts, load.ts
    logo/          logo.ts, paths.ts
    react/         MGProvider.tsx, Icon.tsx, Logo.tsx, MGSprite.tsx, ThemeScript.tsx, useMGInit.ts
public/
  fonts/           IBM Plex Sans и Mono (10 файлов .woff2)`;

const LAYOUT_NEXT = `import type { ReactNode } from 'react';
import '@/kit/styles/index.css';
import { MGProvider, MGSprite, ThemeScript } from '@/kit';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <MGSprite />
        <div className="mg-backdrop" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <MGProvider>{children}</MGProvider>
      </body>
    </html>
  );
}`;

const PAGE_SERVER = `export default function Page() {
  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 16px' }}>
      <article className="mg-card mg-glass-2">
        <header className="mg-card__head">
          <div>
            <h1 className="mg-card__title">Заявка ПР-481</h1>
            <p className="mg-card__desc">Сварочный робот СВ-207</p>
          </div>
          <span className="mg-badge" data-tone="err" data-dot>Простой</span>
        </header>
        <p className="mg-sub">Робот остановился на третьей операции.</p>
        <footer className="mg-card__foot">
          <button className="mg-btn" type="button">История</button>
          <button className="mg-btn mg-btn--primary" type="button">Принять</button>
        </footer>
      </article>
    </main>
  );
}`;

const CLIENT_CARD = `'use client';

import { useState } from 'react';
import { Icon, toast, toastAttr, useTheme } from '@/kit';

export function RequestCard() {
  const { resolvedTheme, setTheme } = useTheme();
  const [area, setArea] = useState('');
  const [qty, setQty] = useState(8);

  return (
    <article className="mg-card mg-glass-2">
      <header className="mg-card__head">
        <h1 className="mg-card__title">Заявка ПР-481</h1>
        <span className="mg-badge" data-tone="err" data-dot>Простой</span>
      </header>

      <div className="mg-field">
        <label className="mg-label" htmlFor="area">Участок</label>
        <select
          id="area"
          data-mg="select"
          data-placeholder="Выберите участок"
          defaultValue=""
          onChange={(e) => setArea(e.target.value)}
        >
          <option value="" disabled>Выберите участок</option>
          <option value="asm">Сборка</option>
          <option value="weld">Сварка</option>
        </select>
      </div>

      <div className="mg-field">
        <label className="mg-label" htmlFor="qty">Количество, шт.</label>
        <div className="mg-stepper" data-mg="stepper">
          <button className="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Уменьшить">
            <Icon name="minus" />
          </button>
          <input
            className="mg-input"
            id="qty"
            type="number"
            min={0}
            max={999}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          />
          <button className="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Увеличить">
            <Icon name="plus" />
          </button>
        </div>
      </div>

      <p className="mg-sub">Участок: {area || 'не выбран'}, количество: {qty}</p>

      <footer className="mg-card__foot">
        <button className="mg-btn" type="button" data-mg-open="#confirm">Остановить линию</button>
        <button className="mg-btn" type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
          <Icon name={resolvedTheme === 'dark' ? 'sun' : 'moon'} /> Тема
        </button>
        <button
          className="mg-btn mg-btn--primary"
          type="button"
          onClick={() => void toast({ title: 'Заявка принята', tone: 'ok' })}
        >
          <Icon name="check" /> Принять
        </button>
      </footer>

      <dialog className="mg-dialog mg-glass-3" id="confirm" data-size="sm" aria-labelledby="confirm-title">
        <div className="mg-dialog__head">
          <h2 className="mg-dialog__title" id="confirm-title">Остановить линию?</h2>
        </div>
        <div className="mg-dialog__foot">
          <button className="mg-btn" type="button" data-mg-close>Отмена</button>
          <button
            className="mg-btn mg-btn--danger"
            type="button"
            data-mg-close
            data-mg-toast={toastAttr({ title: 'Линия остановлена', tone: 'err' })}
          >
            Остановить
          </button>
        </div>
      </dialog>
    </article>
  );
}`;

const THEME_SWITCH = `'use client';

import { Icon, useTheme, type IconName, type ThemePreference } from '@/kit';

const OPTIONS: { value: ThemePreference; label: string; icon: IconName }[] = [
  { value: 'system', label: 'Системная', icon: 'monitor' },
  { value: 'light', label: 'Светлая', icon: 'sun' },
  { value: 'dark', label: 'Тёмная', icon: 'moon' },
];

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="mg-seg" role="radiogroup" aria-label="Тема">
      {OPTIONS.map((o) => (
        <label key={o.value}>
          <input
            type="radio"
            name="theme"
            value={o.value}
            checked={theme === o.value}
            onChange={() => setTheme(o.value)}
          />
          <span><Icon name={o.icon} /> {o.label}</span>
        </label>
      ))}
    </div>
  );
}`;

/* ======================= Установка ======================= */

D.add({
  id: 'installation', type: 'doc', group: 'Начало работы', title: 'Установка', order: 10,
  keywords: 'подключение react next typescript npm копирование kit',
  render() {
    return `
    ${head('Установка', 'Как подключить MGC Glass к существующему проекту на React, Next.js, Vue 3 или Vue 2. Кит копируется в проект папкой, как в shadcn/ui, и не тянет за собой зависимостей.')}
    <div class="dx-prose">
      ${H2('framework', 'Выберите фреймворк')}
      <div data-mg="tabs">
        <div class="mg-tabs" role="tablist" aria-label="Фреймворк">
          <button role="tab" aria-controls="fw-react" aria-selected="true">React и Next.js</button>
          <button role="tab" aria-controls="fw-vue3">Vue 3</button>
          <button role="tab" aria-controls="fw-vue27">Vue 2.7</button>
          <button role="tab" aria-controls="fw-vue26">Vue 2.6</button>
        </div>
        <div class="dx-fw">
          <div id="fw-react">
            ${table(['Что', 'Значение'], [
              ['Копировать', '<code>kit/react</code> и общие папки, шрифты'],
              ['Подключение', '<code>MGProvider</code>, <code>ThemeScript</code>, <code>MGSprite</code> в корневом шаблоне'],
              ['Тема и уведомления', '<code>useTheme()</code>, <code>toast()</code>'],
              ['Инструкции', '<a class="mg-link" href="/docs/nextjs">Next.js</a>, <a class="mg-link" href="/docs/react-vite">React + Vite</a>, <a class="mg-link" href="/docs/react-usage">Компоненты в React</a>'],
            ])}
          </div>
          <div id="fw-vue3" hidden>
            ${table(['Что', 'Значение'], [
              ['Копировать', '<code>kit/vue3</code> и общие папки, шрифты'],
              ['Подключение', '<code>app.use(MGPlugin)</code> и один импорт стилей'],
              ['Тема и уведомления', 'Composition API: <code>useTheme()</code>, <code>useToast()</code>. Options API: <code>this.$mg</code>'],
              ['Инструкции', '<a class="mg-link" href="/docs/vue3">Vue 3</a> (Vite, Nuxt 3, Vuetify 3), <a class="mg-link" href="/docs/vue-usage">Компоненты во Vue</a>'],
            ])}
          </div>
          <div id="fw-vue27" hidden>
            ${table(['Что', 'Значение'], [
              ['Копировать', '<code>kit/vue2</code> + <code>kit/vue27</code> и общие папки, шрифты'],
              ['Подключение', '<code>Vue.use(MGPlugin)</code> и один импорт стилей'],
              ['Тема и уведомления', 'Composition API встроен в 2.7: <code>useTheme()</code>. Options API: <code>this.$mg</code>'],
              ['Инструкции', '<a class="mg-link" href="/docs/vue2#v27">Vue 2.7</a>, <a class="mg-link" href="/docs/vue-usage">Компоненты во Vue</a>'],
            ])}
          </div>
          <div id="fw-vue26" hidden>
            ${table(['Что', 'Значение'], [
              ['Копировать', '<code>kit/vue2</code> + <code>kit/vue26</code> и общие папки, шрифты'],
              ['Подключение', '<code>Vue.use(MGPlugin)</code>, для composables ещё <code>@vue/composition-api</code>'],
              ['Тема и уведомления', 'Options API: <code>this.$mg</code> или <code>mgMixin</code>. Composition API: <code>kit/vue26/composition</code>'],
              ['Инструкции', '<a class="mg-link" href="/docs/vue2#v26">Vue 2.6</a>, <a class="mg-link" href="/docs/vue-usage">Компоненты во Vue</a>'],
            ])}
          </div>
        </div>
      </div>

      ${H2('chto-vnutri', 'Что входит в кит')}
      ${table(['Часть', 'Где лежит', 'Что делает'], [
        ['Стили', '<code>kit/styles</code>', 'Токены, стекло, база и стили всех компонентов. Обычный CSS, без препроцессоров и Tailwind.'],
        ['Поведение', '<code>kit/runtime</code>', 'Классы компонентов с состоянием: вкладки, выпадающий список, меню, диалог, уведомления. Загружается только в браузере, отдельным куском, при первом обращении.'],
        ['React-слой', '<code>kit/react</code>', '<code>MGProvider</code>, <code>useTheme</code>, <code>Icon</code>, <code>Logo</code>, <code>MGSprite</code>, <code>ThemeScript</code>.'],
        ['Vue-слой', '<code>kit/vue3</code>, <code>kit/vue27</code>, <code>kit/vue26</code>', 'Плагин, composables <code>useTheme</code>, <code>useToast</code>, объект <code>$mg</code> для Options API, компоненты <code>MgIcon</code>, <code>MgLogo</code>, <code>MgSprite</code>, <code>MgSelect</code>. Берите один адаптер под вашу версию Vue.'],
        ['Логотипы', '<code>kit/logo</code>', 'Пять вариантов MGC GROUP, один набор контуров для React, Vue и обычного HTML.'],
        ['Типы', '<code>kit/types.ts</code>', 'Темы, плотность, параметры уведомлений, имена иконок, типы событий <code>mg:*</code>.'],
        ['Шрифты', '<code>public/fonts</code>', 'IBM Plex Sans и IBM Plex Mono, латиница и кириллица.'],
      ])}

      ${H2('trebovaniya', 'Требования')}
      ${table(['Что', 'Проверено на', 'Комментарий'], [
        ['React', '19', 'Хуки и контекст. Версии 18.x не прогонялись.'],
        ['Next.js', '16, App Router', 'Серверные и клиентские компоненты. Pages Router: см. страницу про Next.js.'],
        ['Vite', '7', 'Шаблон <code>react-ts</code>.'],
        ['Vue', '3.5, 2.7.16, 2.6.14', 'Options и Composition API. Подробно: <a class="mg-link" href="/docs/vue3">Vue 3</a>, <a class="mg-link" href="/docs/vue2">Vue 2</a>.'],
        ['TypeScript', '5.9, <code>strict</code>', 'Нужна версия 5.0 и новее: в типах используется <code>export type *</code>.'],
        ['Браузеры', 'Chrome и Edge 120+, Safari 17.4+, Firefox 125+', 'Нужен Popover API: на нём работают меню, список, подсказки и уведомления. Без <code>backdrop-filter</code> стекло заменяется плотной заливкой.'],
      ])}

      ${H2('podklyuchenie', 'Подключение за четыре шага')}
      <ol class="dx-steps">
        <li><h3>Скопируйте файлы</h3>
          <p>Папку <code>kit</code> положите в <code>src</code> вашего проекта, шрифты в <code>public/fonts</code>:</p>
          ${code(TREE, 'text')}</li>
        <li><h3>Подключите стили</h3>
          <p>Один импорт в корне приложения. Внутри уже стоит правильный порядок: токены, стекло, база, компоненты.</p>
          ${code(`import '@/kit/styles/index.css';`, 'ts')}</li>
        <li><h3>Добавьте обвязку в корневой шаблон</h3>
          <p><code>ThemeScript</code> ставит тему до первой отрисовки, <code>MGSprite</code> подключает иконки, <code>mg-backdrop</code> даёт стеклу что размывать, <code>MGProvider</code> загружает поведение. Готовый код для каждого окружения: <a class="mg-link" href="/docs/nextjs">Next.js</a>, <a class="mg-link" href="/docs/react-vite">React + Vite</a>.</p></li>
        <li><h3>Пишите интерфейс</h3>
          <p>Компоненты кита это CSS-классы и атрибуты. Простые из них работают даже в серверных компонентах, для остальных нужен клиентский компонент. Подробно: <a class="mg-link" href="/docs/react-usage">Компоненты в React</a>.</p></li>
      </ol>

      ${H2('pochemu-papka', 'Почему папка, а не npm-пакет')}
      <p>Кит на стадии эскиза, его API ещё меняется. Копирование даёт то же, что в shadcn/ui: код лежит в вашем репозитории, его видно и можно править, нет скрытых обновлений. Публичная поверхность уже оформлена отдельно, это файл <code>kit/index.ts</code>. Когда она устоится, кит выедет в приватный пакет, а импорты <code>@/kit</code> заменятся одной строкой.</p>
      ${note('info', 'Свои правки держите отдельно', 'Не правьте файлы в <code>kit/styles</code>. Переопределяйте токены в своём CSS: так обновление кита сведётся к замене папки. Как это делать: <a class="mg-link" href="/docs/theming">Темизация</a>.')}

      ${H2('struktura', 'Структура папки')}
      <p>Всё, что нужно приложению, экспортируется из <code>kit/index.ts</code>. Остальное внутреннее: на него можно не смотреть.</p>
      ${code(TREE, 'text')}
    </div>`;
  },
});

/* ======================= Next.js ======================= */

D.add({
  id: 'nextjs', type: 'doc', group: 'Начало работы', title: 'Next.js', order: 11,
  keywords: 'next app router layout server client use client ssr hydration',
  render() {
    return `
    ${head('Next.js', 'Подключение к проекту на App Router с TypeScript: от пустого приложения до страницы с выпадающим списком, диалогом и уведомлением.')}
    <div class="dx-prose">
      ${H2('shagi', 'Пошаговая настройка')}
      <ol class="dx-steps">
        <li><h3>Создайте проект</h3>
          <p>Если проекта ещё нет. Флаги включают TypeScript, App Router, папку <code>src</code> и алиас <code>@/*</code>:</p>
          ${code(`npx create-next-app@latest my-app --ts --app --src-dir --import-alias "@/*"
cd my-app`, 'bash')}</li>
        <li><h3>Скопируйте кит</h3>
          <p><code>kit</code> в <code>src/kit</code>, шрифты в <code>public/fonts</code>.</p>
          ${code(TREE, 'text')}</li>
        <li><h3>Проверьте алиас</h3>
          <p>В <code>tsconfig.json</code> должен быть путь <code>@/*</code>. После <code>create-next-app</code> с флагом выше он уже есть.</p>
          ${code(`{
  "compilerOptions": {
    "strict": true,
    "paths": { "@/*": ["./src/*"] }
  }
}`, 'json', 'tsconfig.json')}</li>
        <li><h3>Настройте корневой макет</h3>
          <p>Это единственное место, где кит подключается глобально. Макет остаётся серверным компонентом.</p>
          ${code(LAYOUT_NEXT, 'tsx', 'src/app/layout.tsx')}</li>
        <li><h3>Соберите первую страницу</h3>
          <p>Простые компоненты (карточка, бейдж, кнопка, поле) это только классы. Их можно использовать прямо в серверном компоненте, без <code>'use client'</code> и без JavaScript на клиенте.</p>
          ${code(PAGE_SERVER, 'tsx', 'src/app/page.tsx')}</li>
        <li><h3>Добавьте компонент с поведением</h3>
          <p>Выпадающий список, числовой ввод, диалог, уведомление и тема требуют браузера, поэтому такой компонент клиентский. Он же показывает, как значения попадают в состояние React.</p>
          ${code(CLIENT_CARD, 'tsx', 'src/app/request-card.tsx')}
          <p>Подключите его на странице вместо серверной разметки:</p>
          ${code(`import { RequestCard } from './request-card';

export default function Page() {
  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 16px' }}>
      <RequestCard />
    </main>
  );
}`, 'tsx', 'src/app/page.tsx')}</li>
      </ol>

      ${H2('chto-za-obvyazka', 'Что делает каждая строка макета')}
      ${table(['Элемент', 'Зачем нужен'], [
        ['<code>import \'@/kit/styles/index.css\'</code>', 'Подключает токены, стекло, базу и компоненты. Подключается один раз.'],
        ['<code>suppressHydrationWarning</code> на <code>&lt;html&gt;</code>', 'Скрипт темы меняет <code>data-theme</code> до гидрации. Без этого флага React напишет в консоль о несовпадении атрибутов.'],
        ['<code>&lt;ThemeScript /&gt;</code> в <code>&lt;head&gt;</code>', 'Читает сохранённую тему и выставляет <code>data-theme</code> до первой отрисовки. Без него страница мигнёт не той темой.'],
        ['<code>&lt;MGSprite /&gt;</code>', 'Спрайт иконок. Нужен для <code>Icon</code> и для встроенных иконок компонентов (уведомление, меню, выпадающий список).'],
        ['<code>.mg-backdrop</code>', 'Фон страницы: в светлой теме с мягкими световыми пятнами, в тёмной ровный серый, как в macOS. Класс нужен всегда: он красит страницу и подхватывает смену темы.'],
        ['<code>&lt;MGProvider&gt;</code>', 'Клиентский компонент. Загружает поведение кита, следит за темой и подключает компоненты <code>data-mg</code> к новой разметке.'],
      ])}

      ${H2('theme-switch', 'Переключатель темы')}
      <p>Тем две, светлая и тёмная, плюс «Системная». Хук <code>useTheme</code> отдаёт выбор пользователя (<code>theme</code>), итог (<code>resolvedTheme</code>, всегда <code>light</code> или <code>dark</code>) и сеттер.</p>
      ${code(THEME_SWITCH, 'tsx', 'src/components/theme-switch.tsx')}
      <p>Выбор сохраняется в <code>localStorage</code>. В режиме «Системная» тема следует за настройкой ОС и меняется на лету.</p>

      ${H2('server-client', 'Серверные и клиентские компоненты')}
      ${table(['Что', 'Где можно использовать', 'Почему'], [
        ['Классы <code>mg-*</code> и атрибуты <code>data-*</code>', 'Везде', 'Это разметка и CSS.'],
        ['<code>Icon</code>, <code>MGSprite</code>, <code>ThemeScript</code>', 'Везде', 'Без состояния и хуков.'],
        ['<code>MGProvider</code>, <code>useTheme</code>, <code>useDensity</code>, <code>useMGInit</code>', 'Только клиентские компоненты', 'Используют состояние и эффекты. Файлы уже помечены <code>\'use client\'</code>.'],
        ['<code>toast</code>', 'Обработчики и эффекты в браузере', 'На сервере вызов отклоняется с понятной ошибкой.'],
        ['Компоненты с <code>data-mg</code>', 'Разметка может быть в серверном компоненте', 'Поведение подключится в браузере само, когда загрузится <code>MGProvider</code>.'],
      ])}
      ${note('info', 'Выпадающий список в серверном компоненте', 'Список можно описать в серверном компоненте, но передать выбор в состояние React получится только в клиентском: нужен <code>onChange</code>.')}

      ${H2('pages-router', 'Pages Router')}
      <p>Схема та же: <code>import '@/kit/styles/index.css'</code> и <code>&lt;MGProvider&gt;</code> в <code>pages/_app.tsx</code>, <code>&lt;ThemeScript /&gt;</code> внутри <code>&lt;Head&gt;</code> из <code>next/document</code>, <code>&lt;MGSprite /&gt;</code> и <code>.mg-backdrop</code> в <code>_app</code> перед компонентом страницы.</p>
      ${note('warn', 'Не проверялось', 'Этот вариант собран по аналогии и не прогонялся на чистом проекте. Если найдёте расхождение, сообщите.')}

      ${H2('proverka', 'Как проверить, что всё работает')}
      <ul class="dx-list">
        <li>В инструментах разработчика на <code>&lt;html&gt;</code> стоит <code>data-theme="light"</code> или <code>"dark"</code>.</li>
        <li>Вкладка «Сеть» не показывает 404 на <code>/fonts/ibm-plex-…woff2</code>.</li>
        <li>В консоли браузера <code>window.MG</code> определён (появляется после загрузки <code>MGProvider</code>).</li>
        <li>Выпадающий список открывается, а смена темы не вызывает перезагрузку страницы.</li>
        <li><code>npx tsc --noEmit</code> проходит без ошибок.</li>
      </ul>
      <p>Если что-то не так, откройте <a class="mg-link" href="/docs/troubleshooting">Частые проблемы</a>.</p>
    </div>`;
  },
});

/* ======================= React + Vite ======================= */

const MAIN_VITE = `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './kit/styles/index.css';
import { MGProvider, MGSprite } from './kit';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MGSprite />
    <div className="mg-backdrop" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
    <MGProvider>
      <App />
    </MGProvider>
  </StrictMode>,
);`;

const INDEX_HTML = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My app</title>
    <script>
      (function () {
        var r = document.documentElement, t = 'system', d = null;
        try { t = localStorage.getItem('mg:theme') || 'system'; d = localStorage.getItem('mg:density'); } catch (e) {}
        if (t !== 'light' && t !== 'dark') t = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
        r.dataset.theme = t; if (d) r.dataset.density = d;
      })();
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`;

const APP_VITE = `import { Icon, toast, useTheme } from './kit';

export function App() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 16px' }}>
      <article className="mg-card mg-glass-2">
        <header className="mg-card__head">
          <h1 className="mg-card__title">Заявка ПР-481</h1>
          <span className="mg-badge" data-tone="err" data-dot>Простой</span>
        </header>
        <footer className="mg-card__foot">
          <button className="mg-btn" type="button" onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
            <Icon name="sun" /> Тема
          </button>
          <button className="mg-btn mg-btn--primary" type="button" onClick={() => void toast({ title: 'Готово', tone: 'ok' })}>
            Принять
          </button>
        </footer>
      </article>
    </main>
  );
}`;

D.add({
  id: 'react-vite', type: 'doc', group: 'Начало работы', title: 'React + Vite', order: 12,
  keywords: 'vite react spa typescript index.html',
  render() {
    return `
    ${head('React + Vite', 'Подключение к одностраничному приложению. Отличие от Next.js одно: тему до первой отрисовки ставит скрипт в <code>index.html</code>, а не компонент.')}
    <div class="dx-prose">
      <ol class="dx-steps">
        <li><h3>Создайте проект</h3>
          ${code(`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install`, 'bash')}</li>
        <li><h3>Скопируйте кит</h3>
          <p><code>kit</code> в <code>src/kit</code>, шрифты в <code>public/fonts</code>. Vite отдаёт содержимое <code>public</code> из корня, поэтому пути <code>/fonts/…</code> в CSS работают без настройки.</p></li>
        <li><h3>Поставьте тему до отрисовки</h3>
          <p>Скрипт кладётся в <code>&lt;head&gt;</code> и выполняется до загрузки приложения. Он повторяет компонент <code>ThemeScript</code> из Next.js.</p>
          ${code(INDEX_HTML, 'html', 'index.html')}</li>
        <li><h3>Подключите стили и провайдер</h3>
          ${code(MAIN_VITE, 'tsx', 'src/main.tsx')}</li>
        <li><h3>Используйте компоненты</h3>
          ${code(APP_VITE, 'tsx', 'src/App.tsx')}</li>
      </ol>

      ${H2('tipy', 'Настройки TypeScript')}
      <p>Шаблон Vite уже включает <code>strict</code>, <code>verbatimModuleSyntax</code> и <code>types: ["vite/client"]</code>. Кит с этими настройками собирается без изменений. Алиас <code>@</code> не нужен: достаточно относительных путей, как выше. Если хотите алиас, добавьте его и в <code>tsconfig.app.json</code> (<code>paths</code>), и в <code>vite.config.ts</code> (<code>resolve.alias</code>).</p>

      ${H2('strictmode', 'React.StrictMode')}
      <p>В режиме разработки React монтирует компоненты дважды. <code>MGProvider</code> это учитывает: подписки снимаются в очистке эффекта, а повторная инициализация компонентов кита безопасна.</p>

      ${H2('dalshe', 'Дальше')}
      <ul class="dx-list">
        <li><a class="mg-link" href="/docs/react-usage">Компоненты в React</a>: выпадающий список, числовой ввод, меню, диалог, уведомления.</li>
        <li><a class="mg-link" href="/docs/typescript">TypeScript</a>: типы кита и события.</li>
        <li><a class="mg-link" href="/docs/troubleshooting">Частые проблемы</a>.</li>
      </ul>
    </div>`;
  },
});

/* ======================= TypeScript ======================= */

const BADGE_WRAPPER = `import type { ReactNode } from 'react';
import type { Tone } from '@/kit';

type BadgeTone = Exclude<Tone, 'neutral'>;

interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  children: ReactNode;
}

export function Badge({ tone, dot = true, children }: BadgeProps) {
  return (
    <span className="mg-badge" data-tone={tone} data-dot={dot || undefined}>
      {children}
    </span>
  );
}

// <Badge tone="err">Простой</Badge>
// <Badge tone="error">…</Badge>   // ошибка компиляции`;

const EVENTS_TS = `import { useEffect, useState } from 'react';

export function useMenuChoice() {
  const [choice, setChoice] = useState<string | null>(null);

  useEffect(() => {
    // тип события и e.detail выводятся автоматически
    const onSelect = (e: DocumentEventMap['mg:select']) => setChoice(e.detail.value);
    document.addEventListener('mg:select', onSelect);
    return () => document.removeEventListener('mg:select', onSelect);
  }, []);

  return choice;
}`;

const POPOVER_TYPES = `import 'react';

declare module 'react' {
  interface HTMLAttributes<T> {
    popover?: '' | 'auto' | 'manual';
  }
}`;

D.add({
  id: 'typescript', type: 'doc', group: 'Начало работы', title: 'TypeScript', order: 13,
  keywords: 'типы ts tsx strict события mg:select toast tone iconname',
  render() {
    return `
    ${head('TypeScript', 'Что в ките типизировано, как работать с событиями и как строить собственные обёртки так, чтобы неверный тон или имя иконки не компилировались.')}
    <div class="dx-prose">
      ${H2('chto-tipizirovano', 'Что типизировано')}
      <p>Публичная поверхность кита описана в <code>kit/types.ts</code> и экспортируется из <code>@/kit</code>. Внутренности поведения (<code>kit/runtime</code>) написаны на ванильном JS с классами и помечены <code>// @ts-nocheck</code>: в них проверок нет, но снаружи они видны только через типизированный интерфейс <code>MGRuntime</code>.</p>
      ${table(['Тип', 'Значения', 'Где используется'], [
        ['<code>ThemePreference</code>', '<code>\'system\' | \'light\' | \'dark\'</code>', '<code>useTheme().theme</code>, <code>setTheme()</code>'],
        ['<code>ResolvedTheme</code>', '<code>\'light\' | \'dark\'</code>', '<code>useTheme().resolvedTheme</code>, <code>data-theme</code> на <code>&lt;html&gt;</code>'],
        ['<code>Density</code>', '<code>\'comfortable\' | \'compact\' | \'terminal\'</code>', '<code>useDensity()</code>'],
        ['<code>Tone</code>', '<code>\'ok\' | \'warn\' | \'err\' | \'info\' | \'neutral\'</code>', 'Уведомления, ваши обёртки'],
        ['<code>ToastOptions</code>', '<code>title</code>, <code>description?</code>, <code>tone?</code>, <code>duration?</code>, <code>action?</code>', '<code>toast()</code>, <code>toastAttr()</code>'],
        ['<code>IconName</code>', 'Все имена иконок спрайта', '<code>&lt;Icon name="…" /&gt;</code>'],
        ['<code>MGRuntime</code>', 'Интерфейс поведения: <code>init</code>, <code>toast</code>, <code>dialog</code>, <code>theme</code>, <code>density</code>', '<code>loadMG()</code>, <code>window.MG</code>'],
        ['<code>MGEventMap</code>', 'События <code>mg:theme</code>, <code>mg:density</code>, <code>mg:change</code>, <code>mg:select</code>, <code>mg:selection</code>', '<code>addEventListener</code>'],
      ])}

      ${H2('proverka-na-etapah', 'Опечатки ловит компилятор')}
      ${code(`import { Icon, toast } from '@/kit';

<Icon name="plus" />        // ок
<Icon name="plsu" />        // ошибка: такой иконки нет

void toast({ title: 'Готово', tone: 'ok' });      // ок
void toast({ title: 'Готово', tone: 'success' }); // ошибка: нет такого тона
void toast({ tone: 'ok' });                       // ошибка: нет title`, 'tsx')}

      ${H2('sobytiya', 'События кита')}
      <p>Кит сообщает о себе событиями <code>CustomEvent</code> с префиксом <code>mg:</code>. Они всплывают, поэтому слушать можно на <code>document</code>. Типы подключены через глобальное расширение <code>DocumentEventMap</code>, поэтому объект <code>e.detail</code> уже типизирован.</p>
      ${table(['Событие', 'Когда', '<code>detail</code>'], [
        ['<code>mg:select</code>', 'Выбран пункт меню', '<code>{ value: string; item: HTMLElement }</code>'],
        ['<code>mg:change</code>', 'Переключена вкладка', '<code>{ index: number; tab: HTMLElement }</code>'],
        ['<code>mg:selection</code>', 'Изменён выбор строк в таблице', '<code>{ count: number }</code>'],
        ['<code>mg:theme</code>', 'Сменилась тема', '<code>{ theme: ThemePreference; resolved: ResolvedTheme }</code>'],
        ['<code>mg:density</code>', 'Сменилась плотность', '<code>{ density: Density }</code>'],
      ])}
      ${code(EVENTS_TS, 'tsx', 'use-menu-choice.ts')}
      ${note('info', 'Выпадающий список события не создаёт', 'У <code>&lt;select data-mg="select"&gt;</code> значение приходит обычным нативным событием <code>change</code>. В React это <code>onChange</code> на самом <code>select</code>.')}

      ${H2('obertki', 'Свои обёртки над классами')}
      <p>Кит намеренно остаётся набором классов: так простые компоненты работают в серверных компонентах и не прячут разметку. Если вам нужна проверка пропсов, оформите обёртку сами. Типы <code>Tone</code> и <code>IconName</code> для этого экспортируются.</p>
      ${code(BADGE_WRAPPER, 'tsx', 'src/components/badge.tsx')}

      ${H2('data-atributy', 'Атрибуты data-* и popover')}
      <p>Любой <code>data-*</code> TypeScript принимает в JSX без объявлений, поэтому <code>data-mg</code>, <code>data-tone</code>, <code>data-mg-open</code> и остальные работают сразу.</p>
      <p>Атрибут <code>popover</code> (он нужен меню и поповеру) входит в типы <code>@types/react</code> версии 19 и выше. На 18.x добавьте объявление:</p>
      ${code(POPOVER_TYPES, 'ts', 'src/types/popover.d.ts')}

      ${H2('window-mg', 'Прямой доступ к поведению')}
      <p>Обычно хватает <code>toast()</code> и хуков. Если нужен весь интерфейс, например открыть диалог из кода, получите его асинхронно:</p>
      ${code(`import { loadMG } from '@/kit';

async function openConfirm() {
  const MG = await loadMG();   // тип MGRuntime
  MG.dialog.open('#confirm');
}`, 'ts')}
      <p>Для диалога есть и нативный путь: <code>ref.current?.showModal()</code> на элементе <code>&lt;dialog&gt;</code>.</p>

      ${H2('strict', 'Строгий режим')}
      <p>Кит собирается при <code>strict</code>, <code>verbatimModuleSyntax</code>, <code>isolatedModules</code>, <code>noUnusedLocals</code> и <code>erasableSyntaxOnly</code>. Отдельных настроек в вашем <code>tsconfig</code> не требуется.</p>
    </div>`;
  },
});

/* ======================= Компоненты в React ======================= */

const SELECT_JSX = `<div className="mg-field">
  <label className="mg-label" htmlFor="area">Участок</label>
  <select
    id="area"
    data-mg="select"
    data-placeholder="Выберите участок"
    defaultValue=""
    onChange={(e) => setArea(e.target.value)}
  >
    <option value="" disabled>Выберите участок</option>
    <option value="asm">Сборка</option>
    <option value="weld">Сварка</option>
  </select>
</div>`;

const MENU_JSX = `'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/kit';

export function ActionsMenu() {
  const [last, setLast] = useState('');

  useEffect(() => {
    const onSelect = (e: DocumentEventMap['mg:select']) => setLast(e.detail.value);
    document.addEventListener('mg:select', onSelect);
    return () => document.removeEventListener('mg:select', onSelect);
  }, []);

  return (
    <div data-mg="menu">
      <button className="mg-btn" type="button" data-menu-trigger aria-haspopup="menu">
        Действия <Icon name="chevron-down" />
      </button>
      <div className="mg-menu mg-glass-3" popover="auto">
        <button className="mg-menu-item" role="menuitem" data-value="edit"><Icon name="edit" /> Редактировать</button>
        <button className="mg-menu-item" role="menuitem" data-value="copy"><Icon name="copy" /> Дублировать</button>
        <div className="mg-menu-sep" role="separator" />
        <button className="mg-menu-item" role="menuitem" data-value="delete" data-tone="danger"><Icon name="trash" /> Удалить</button>
      </div>
      <output className="mg-sub">{last}</output>
    </div>
  );
}`;

const TABS_JSX = `<div data-mg="tabs">
  <div className="mg-tabs" role="tablist" aria-label="Оборудование">
    <button role="tab" aria-controls="tab-state" aria-selected="true">Состояние</button>
    <button role="tab" aria-controls="tab-history">История</button>
  </div>
  <div id="tab-state"><p className="mg-sub">Давление в норме.</p></div>
  <div id="tab-history" hidden><p className="mg-sub">3 остановки за месяц.</p></div>
</div>`;

const DIALOG_REF = `'use client';

import { useRef } from 'react';

export function ConfirmButton() {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="mg-btn" type="button" onClick={() => ref.current?.showModal()}>Открыть</button>
      <dialog ref={ref} className="mg-dialog mg-glass-3" data-size="sm" aria-labelledby="c-title">
        <div className="mg-dialog__head"><h2 className="mg-dialog__title" id="c-title">Подтвердите действие</h2></div>
        <div className="mg-dialog__foot">
          <button className="mg-btn" type="button" data-mg-close>Отмена</button>
          <button className="mg-btn mg-btn--primary" type="button" onClick={() => ref.current?.close('ok')}>Подтвердить</button>
        </div>
      </dialog>
    </>
  );
}`;

D.add({
  id: 'react-usage', type: 'doc', group: 'Начало работы', title: 'Компоненты в React', order: 14,
  keywords: 'jsx classname defaultvalue onchange data-mg select stepper menu dialog toast tabs key init',
  render() {
    return `
    ${head('Компоненты в React', 'Как переносить разметку из документации в JSX, какие компоненты нужны с клиентским кодом и как получать из них значения.')}
    <div class="dx-prose">
      ${H2('dva-vida', 'Два вида компонентов')}
      ${table(['Вид', 'Примеры', 'Как использовать'], [
        ['Только CSS', 'Кнопка, бейдж, карточка, поле ввода, переключатель, чекбокс, прогресс, скелетон, алерт, таймлайн, таблица (без сортировки)', 'Классы <code>mg-*</code> и атрибуты. Подходят серверным компонентам.'],
        ['С поведением', 'Выпадающий список, вкладки, аккордеон, меню, поповер, ползунок, числовой ввод, таблица с выбором, диалог, подсказка, уведомление', 'Тот же JSX, но подключаются скриптом кита. Нужен <code>MGProvider</code> в корне.'],
      ])}
      <p>На странице каждого компонента в разделе «Компоненты» видно, к какому виду он относится: у компонентов с поведением в шапке есть пометка <code>data-mg="…"</code>.</p>

      ${H2('html-v-jsx', 'Из HTML в JSX')}
      <p>Разметка в документации обычный HTML. Для React меняется немного:</p>
      ${table(['В HTML', 'В JSX', 'Комментарий'], [
        ['<code>class</code>', '<code>className</code>', ''],
        ['<code>for</code>', '<code>htmlFor</code>', 'У <code>label</code>.'],
        ['<code>selected</code> на <code>option</code>', '<code>defaultValue</code> на <code>select</code>', 'Для выпадающего списка без управления из React.'],
        ['<code>value="8"</code> на <code>input</code>', '<code>value={qty}</code> + <code>onChange</code> или <code>defaultValue</code>', 'Как у любого поля в React.'],
        ['<code>hidden</code>, <code>required</code>, <code>disabled</code>', 'Те же, булевы', '<code>hidden</code> у панелей вкладок остаётся атрибутом.'],
        ['<code>aria-*</code>, <code>role</code>, <code>data-*</code>', 'Те же', 'Переносятся как есть.'],
        ['<code>&lt;i&gt;&lt;/i&gt;</code>', '<code>&lt;i /&gt;</code>', 'Самозакрывающиеся теги.'],
        ['<code>style="gap:8px"</code>', '<code>style={{ gap: 8 }}</code>', 'Объект вместо строки.'],
        ['Иконка <code>&lt;svg class="mg-ic"&gt;&lt;use …&gt;</code>', '<code>&lt;Icon name="plus" /&gt;</code>', 'Компонент из кита.'],
      ])}

      ${H2('select', 'Выпадающий список')}
      <p>Остаётся нативным <code>&lt;select&gt;</code>, кит рисует поверх него стеклянную панель. Значение и форма работают как обычно, поэтому <code>onChange</code> ставится на сам <code>select</code>. Используйте <code>defaultValue</code>: список неуправляемый, выбор делает пользователь.</p>
      ${code(SELECT_JSX, 'tsx')}
      <p>Режим поиска включается атрибутом <code>data-searchable</code>, подсказка пустого значения задаётся <code>data-placeholder</code>.</p>
      ${note('warn', 'Меняйте варианты через key', 'Кит оборачивает нативный <code>select</code> в свою разметку. Если список опций приходит из запроса и меняется, поставьте <code>key</code> на родительский контейнер поля: тогда React пересоздаст всё целиком, а кит подключится заново. Не ставьте <code>key</code> на сам <code>select</code>.')}

      ${H2('stepper', 'Числовой ввод')}
      <p>Кнопки «минус» и «плюс» меняют значение скриптом кита и сообщают об этом так, что обычный <code>onChange</code> у <code>input</code> срабатывает. Поле можно делать управляемым:</p>
      ${code(`<div className="mg-stepper" data-mg="stepper">
  <button className="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Уменьшить"><Icon name="minus" /></button>
  <input className="mg-input" type="number" min={0} max={999} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
  <button className="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Увеличить"><Icon name="plus" /></button>
</div>`, 'tsx')}

      ${H2('tabs', 'Вкладки')}
      <p>Переключением панелей занимается кит, активную вкладку React хранить не нужно. Панели находятся по <code>aria-controls</code>, поэтому <code>id</code> должны быть уникальны на странице. Если нужен номер активной вкладки, слушайте <code>mg:change</code>.</p>
      ${code(TABS_JSX, 'tsx')}

      ${H2('menu', 'Меню действий')}
      <p>Меню открывается в верхнем слое страницы, поэтому его не обрезают контейнеры с <code>overflow</code>. Выбранный пункт приходит событием <code>mg:select</code> с <code>value</code> из атрибута <code>data-value</code>. Атрибуту <code>popover</code> нужны типы React 19 или небольшое объявление, см. <a class="mg-link" href="/docs/typescript">TypeScript</a>.</p>
      ${code(MENU_JSX, 'tsx', 'src/components/actions-menu.tsx')}
      ${note('warn', 'Событие общее', '<code>mg:select</code> всплывает до <code>document</code> от любого меню на странице. Если меню несколько, проверяйте <code>e.target</code> или вешайте слушатель на <code>ref</code> нужного контейнера.')}

      ${H2('dialog', 'Диалог')}
      <p>Диалог это нативный <code>&lt;dialog&gt;</code>. Открыть его можно без кода, атрибутом <code>data-mg-open="#id"</code> на любой кнопке, а закрыть атрибутом <code>data-mg-close</code>. Из кода удобнее ссылка на элемент и нативные методы, они уже типизированы:</p>
      ${code(DIALOG_REF, 'tsx', 'src/components/confirm-button.tsx')}
      <p>Клик по затемнению и клавиша Esc закрывают диалог сами. Чтобы запретить закрытие по затемнению, добавьте <code>data-static</code>.</p>

      ${H2('toast', 'Уведомления')}
      <p>Два способа. Из кода, когда это результат запроса или эффект:</p>
      ${code(`import { toast } from '@/kit';

async function save() {
  await fetch('/api/requests', { method: 'POST' });
  void toast({ title: 'Заявка создана', description: 'Назначена бригаде Б', tone: 'ok' });
}`, 'ts')}
      <p>Из разметки, без обработчика. <code>toastAttr</code> проверяет параметры типами и собирает JSON для атрибута:</p>
      ${code(`import { toastAttr } from '@/kit';

<button className="mg-btn" type="button" data-mg-toast={toastAttr({ title: 'Скопировано', tone: 'info' })}>
  Копировать
</button>`, 'tsx')}
      <p>У уведомления можно задать кнопку действия: <code>action: { label: 'Отменить', onClick: undo }</code>. Время показа <code>duration</code> в миллисекундах, <code>0</code> оставляет уведомление до закрытия вручную.</p>

      ${H2('dinamika', 'Условный рендер и списки')}
      <p>Поведение подключается ко всем <code>[data-mg]</code> на странице, в том числе добавленным позже: <code>MGProvider</code> следит за изменениями DOM. Три правила, чтобы это работало надёжно:</p>
      <ul class="dx-list">
        <li>Условно показывайте <strong>контейнер целиком</strong> (поле, меню, вкладки), а не отдельные его части.</li>
        <li>Не меняйте изнутри React содержимое, которым управляет кит: опции <code>select</code> уже после подключения, пункты уже открытого меню.</li>
        <li>Если автоматическое слежение не нужно, передайте <code>&lt;MGProvider autoInit={false}&gt;</code> и подключайте нужные блоки хуком <code>useMGInit</code>.</li>
      </ul>
      ${code(`import type { ReactNode } from 'react';
import { useMGInit } from '@/kit';

export function Panel({ children }: { children: ReactNode }) {
  const ref = useMGInit<HTMLDivElement>();
  return <div ref={ref}>{children}</div>;
}`, 'tsx')}

      ${H2('plotnost', 'Плотность')}
      <p>Высота полей и кнопок меняется одним атрибутом на <code>&lt;html&gt;</code>. В React удобнее хук:</p>
      ${code(`import { useDensity } from '@/kit';

const { density, setDensity } = useDensity();
setDensity('terminal'); // 'comfortable' | 'compact' | 'terminal'`, 'tsx')}
    </div>`;
  },
});

/* ======================= Частые проблемы ======================= */

D.add({
  id: 'troubleshooting', type: 'doc', group: 'Начало работы', title: 'Частые проблемы', order: 15,
  keywords: 'ошибка не работает hydration шрифты иконки тема вспышка popover',
  render() {
    return `
    ${head('Частые проблемы', 'Симптом, причина и решение. Если вашего случая нет в списке, проверьте раздел «Как проверить» на странице про Next.js.')}
    <div class="dx-prose">
      ${H2('tema', 'Тема и оформление')}
      ${table(['Симптом', 'Причина', 'Решение'], [
        ['Страница на мгновение мигает не той темой', 'Тема применяется уже после отрисовки', 'Поставьте <code>&lt;ThemeScript /&gt;</code> в <code>&lt;head&gt;</code> (Next.js) или скрипт в <code>index.html</code> (Vite).'],
        ['В консоли: «A tree hydrated but some attributes of the server-rendered HTML did not match»', 'Скрипт темы меняет <code>data-theme</code> на <code>&lt;html&gt;</code> до гидрации', 'Добавьте <code>suppressHydrationWarning</code> на <code>&lt;html&gt;</code>. Это нужно только там.'],
        ['Стекло выглядит как плоская заливка', 'Под ним нечего размывать', 'Добавьте <code>.mg-backdrop</code> в корень и не закрашивайте <code>body</code> сплошным фоном.'],
        ['Тема не запоминается', '<code>localStorage</code> недоступен (приватный режим, <code>file://</code>)', 'Тема работает, но сбрасывается. Это штатное поведение, ошибки не будет.'],
        ['Тема «Системная» не реагирует на ОС', 'Выбрана «Светлая» или «Тёмная»', 'Явный выбор отключает слежение. Верните «Системная» в переключателе.'],
      ])}

      ${H2('resursy', 'Шрифты и иконки')}
      ${table(['Симптом', 'Причина', 'Решение'], [
        ['Шрифт не IBM Plex, в сети 404 на <code>/fonts/…</code>', 'Файлы не в <code>public/fonts</code>', 'Скопируйте все 10 файлов <code>.woff2</code>. В Vite и Next.js содержимое <code>public</code> отдаётся из корня.'],
        ['Шрифты 404 при размещении в подпапке (<code>basePath</code>)', 'В <code>tokens.css</code> пути абсолютные: <code>/fonts/…</code>', 'Замените префикс в <code>@font-face</code> на ваш, например <code>/app/fonts/…</code>.'],
        ['Иконок нет, на месте пусто', 'На странице нет спрайта', 'Добавьте <code>&lt;MGSprite /&gt;</code> один раз в корень. Дубликаты не нужны.'],
        ['Иконка есть в компонентах кита, но не в вашем <code>Icon</code>', 'Такого имени нет в спрайте', 'TypeScript подскажет доступные имена. Свои иконки добавляются в <code>kit/react/sprite.ts</code> и тип <code>IconName</code>.'],
      ])}

      ${H2('povedenie', 'Поведение компонентов')}
      ${table(['Симптом', 'Причина', 'Решение'], [
        ['Выпадающий список, меню, вкладки не реагируют', 'В дереве нет <code>MGProvider</code>', 'Оберните приложение в <code>MGProvider</code> в корневом шаблоне.'],
        ['Компонент появился позже и не работает', '<code>autoInit</code> отключён', 'Включите его (по умолчанию он включён) или подключите блок через <code>useMGInit</code>.'],
        ['<code>onChange</code> у выпадающего списка не срабатывает', 'Обработчик повешен не на <code>select</code>, или список управляемый (<code>value</code>)', 'Используйте <code>defaultValue</code> и <code>onChange</code> прямо на <code>&lt;select&gt;</code>.'],
        ['У меню <code>mg:select</code> прилетает чужим меню', 'Событие всплывает до <code>document</code>', 'Фильтруйте по <code>e.target</code> или слушайте контейнер конкретного меню.'],
        ['Старые опции остались после смены списка', 'Кит уже подключился к прежнему <code>select</code>', 'Поставьте <code>key</code> на контейнер поля, чтобы пересоздать его целиком.'],
        ['<code>toast</code> ничего не делает на сервере', 'Вызов вне браузера', 'Вызывайте из обработчика или эффекта. На сервере промис отклоняется с понятной ошибкой.'],
        ['В старом браузере не открываются меню, список и уведомления', 'Нет Popover API', 'Нужны Chrome и Edge 120+, Safari 17.4+, Firefox 125+. Запасного режима для этих компонентов нет.'],
      ])}

      ${H2('vue', 'Vue')}
      ${table(['Симптом', 'Причина', 'Решение'], [
        ['Выпадающий список во Vue не обновляется при смене <code>v-model</code> или опций', 'Используется нативный <code>&lt;select data-mg="select"&gt;</code>: кит переносит его в свою обёртку, Vue теряет с ним связь', 'Берите <code>&lt;MgSelect v-model :options&gt;</code>, см. <a class="mg-link" href="/docs/vue-usage#select">Компоненты во Vue</a>.'],
        ['Vue 2.6: «[vue-composition-api] must call Vue.use(VueCompositionAPI) before using any function»', 'Composables вызваны до регистрации пакета', 'Поставьте <code>Vue.use(VueCompositionAPI)</code> в <code>main.ts</code> до создания корневого экземпляра. Для Options API пакет не нужен.'],
        ['Vue 2.6: ошибка плагина Vite, «Vue 2.7 is required»', '<code>@vitejs/plugin-vue2</code> версии 2 работает только с Vue 2.7', 'Для 2.6 используйте <code>vite-plugin-vue2</code> с Vite 4 или Vue CLI 5.'],
        ['Vue 2: <code>aria-pressed="false"</code> пропадает из разметки', 'Vue 2 удаляет атрибут, когда значение <code>false</code>', 'Передавайте строку: <code>:aria-pressed="x ? \'true\' : \'false\'"</code>.'],
        ['<code>@mg:select</code> не срабатывает', 'Слушатель повешен не на контейнер меню', 'Ставьте <code>@mg:select</code> на элемент с <code>data-mg="menu"</code>.'],
        ['Cannot find module "vue" в файлах кита (проект в монорепозитории)', 'Кит лежит вне проекта, и Node не находит <code>vue</code>', 'В Vite добавьте <code>resolve.dedupe: [\'vue\']</code>, в <code>tsconfig</code> путь <code>"vue": ["./node_modules/vue"]</code>.'],
        ['<code>this.$mg</code> подчёркнут в TypeScript', 'Не подключены типы адаптера', 'Импортируйте что-нибудь из <code>@/kit/vue3</code> (или <code>vue27</code>, <code>vue26</code>) в проекте хотя бы один раз: расширение типов подключается вместе с модулем.'],
        ['Vuetify перебивает типографику и фон', 'Подключён <code>index.css</code> с глобальным сбросом', 'Используйте <code>kit/styles/vuetify.css</code> после стилей Vuetify.'],
      ])}

      ${H2('tipy', 'TypeScript')}
      ${table(['Симптом', 'Причина', 'Решение'], [
        ['Cannot find module "@/kit"', 'Нет алиаса <code>@/*</code>', 'Добавьте <code>paths</code> в <code>tsconfig.json</code> (и <code>resolve.alias</code> в Vite) или замените импорты на относительные.'],
        ['Property "popover" does not exist on type …', '<code>@types/react</code> ниже 19', 'Добавьте объявление из страницы <a class="mg-link" href="/docs/typescript">TypeScript</a>.'],
        ['Type "success" is not assignable to type "Tone"', 'Тон уведомления не из списка', 'Допустимы <code>ok</code>, <code>warn</code>, <code>err</code>, <code>info</code>, <code>neutral</code>.'],
        ['Свойство <code>detail</code> имеет тип <code>unknown</code> или <code>any</code>', 'Событие не из набора <code>mg:*</code>, либо не загружены типы кита', 'Импортируйте что-нибудь из <code>@/kit</code> в проекте хотя бы один раз: расширение типов подключается вместе с модулем.'],
      ])}
    </div>`;
  },
});