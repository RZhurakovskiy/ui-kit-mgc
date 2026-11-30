/* Сборка HTML страниц документации. Работает на сервере и в браузере (чистые строки). */
import { DOCS, type Page } from './index';
import { ic, esc } from '../kit/util';
import { usageSection } from './snippets';
import { withBase } from '../basePath';

let seq = 0;
const nextId = (p: string) => `${p}-${++seq}`;

export const H2 = (id: string, t: string) => `<h2 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h2>`;
export const H3 = (id: string, t: string) => `<h3 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h3>`;

interface Example {
  title?: string;
  desc?: string;
  html: string;
  layout?: string;
  tall?: boolean;
}

/** Превью на сцене. Фон сцены всегда следует теме страницы. */
function demo(ex: Example, o: { frame?: boolean } = {}): string {
  const id = nextId('demo');
  const frame = o.frame
    ? `<div class="dx-demo__bar" data-solo><div class="dx-demo__tools"><div class="mg-seg" role="radiogroup" aria-label="Ширина превью" data-frame-ctl>
        ${[['phone', 'Телефон'], ['tablet', 'Планшет'], ['full', 'Десктоп']].map(([v, l], i) => `<label><input type="radio" name="${id}-w" value="${v}" ${i === 2 ? 'checked' : ''}><span>${l}</span></label>`).join('')}
      </div></div></div>`
    : '';
  return `<section class="dx-demo mg-glass-1" data-demo>
      ${frame}
      <div class="dx-stage" data-bg="auto"${ex.tall ? ' data-tall' : ''}>
        <div class="dx-frame" data-w="full"><div class="dx-canvas" data-layout="${ex.layout || ''}">${ex.html}</div></div>
      </div>
    </section>`;
}

const apiTable = (rows: string[][], head: string[]) =>
  `<div class="dx-api mg-glass-1"><div class="mg-table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;

function pager(p: Page): string {
  const list = DOCS.sorted().filter((q) => !q.skipNav);
  const i = list.indexOf(p);
  const prev = list[i - 1];
  const next = list[i + 1];
  if (!prev && !next) return '';
  const link = (q: Page | undefined, dir: string) => (q ? `<a class="mg-glass-1" href="${q.route}"><small>${dir}</small><b>${esc(q.title)}</b></a>` : '');
  return `<nav class="dx-pager" aria-label="Соседние страницы">${link(prev, 'Назад')}${link(next, 'Далее')}</nav>`;
}

function renderComponent(p: Page): string {
  const [main, ...rest] = p.examples as Example[];
  return `<header class="dx-head">
      <h1>${esc(p.title)}</h1>
      <p class="dx-lead">${p.desc}</p>
      <div class="dx-meta">
        <span class="mg-badge">${esc(p.group)}</span>${p.isNew ? '<span class="mg-badge" data-tone="info">Новое</span>' : ''}
        ${p.cls ? `<code>${esc(p.cls)}</code>` : ''}${p.jsMeta ? `<code>${esc(p.jsMeta)}</code>` : p.js ? `<code>data-mg="${esc(p.js)}"</code>` : '<code>только CSS</code>'}
      </div>
    </header>
    <div class="dx-prose">
    ${demo(main)}
    ${rest.length ? H2('primery', 'Примеры') + rest.map((ex, i) => `${H3('ex-' + i, esc(ex.title || ''))}${ex.desc ? `<p>${ex.desc}</p>` : ''}${demo(ex)}`).join('') : ''}
    ${usageSection(p)}
    ${p.api && p.api.length ? H2('api', 'API') + apiTable(p.api, p.apiHead || ['Имя', 'Тип', 'Описание']) : ''}
    ${p.a11y && p.a11y.length ? H2('dostupnost', 'Доступность') + apiTable(p.a11y, ['Клавиша / атрибут', 'Поведение']) : ''}
    ${p.tokens && p.tokens.length ? H2('tokeny', 'Используемые токены') + `<div class="dx-chips">${p.tokens.map((t: string) => `<code>${esc(t)}</code>`).join('')}</div>` : ''}
    </div>
    ${pager(p)}`;
}

function renderBlock(p: Page): string {
  return `<header class="dx-head">
      <h1>${esc(p.title)}</h1><p class="dx-lead">${p.desc}</p>
      <div class="dx-meta"><span class="mg-badge">Блок</span><span class="mg-badge" data-tone="info">${esc(p.category || '')}</span></div>
    </header>
    <div class="dx-prose">${demo({ html: p.html, layout: 'block', tall: true }, { frame: true })}
    ${usageSection(p)}
    ${H2('sostav', 'Состав')}<p>${p.parts || ''}</p>${pager(p)}</div>`;
}

export function renderNotFound(): string {
  return withBase(`<div class="mg-empty"><div class="mg-empty__icon">${ic('search')}</div><div class="mg-empty__title">Страница не найдена</div><p class="mg-empty__desc">Такого адреса нет в документации. Откройте поиск или вернитесь на главную.</p><a class="mg-btn mg-btn--primary" href="/">На главную</a></div>`);
}

/** HTML страницы по её описанию. */
export function renderPage(p: Page): string {
  seq = 0; // детерминированные id: сервер и клиент дают одинаковую разметку
  const html = p.type === 'component' ? renderComponent(p) : p.type === 'block' ? renderBlock(p) : p.render();
  return withBase(html);
}
