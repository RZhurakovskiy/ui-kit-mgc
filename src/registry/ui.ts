/* Общие фрагменты разметки для страниц документации */
import { ic } from '../kit/util';

export const H2 = (id: string, t: string) =>
  `<h2 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h2>`;

export const H3 = (id: string, t: string) =>
  `<h3 id="${id}"><a class="dx-anchor" href="#" data-to="${id}">${t}</a></h3>`;

export const table = (head: string[], rows: string[][]) =>
  `<div class="dx-api dx-api--text mg-glass-1"><div class="mg-table-wrap"><table><thead><tr>${head
    .map((h) => `<th>${h}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></div></div>`;

const ICON = { info: 'info', warn: 'alert-triangle', ok: 'check-circle' } as const;
export const note = (tone: keyof typeof ICON, title: string, text: string) =>
  `<div class="mg-alert dx-note" data-tone="${tone}">${ic(ICON[tone])}<div><div class="mg-alert__title">${title}</div><div class="mg-alert__desc">${text}</div></div></div>`;

export const head = (title: string, lead: string) =>
  `<header class="dx-head"><h1>${title}</h1><p class="dx-lead">${lead}</p></header>`;
