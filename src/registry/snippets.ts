/* Примеры использования одного и того же компонента: HTML, React, Vue 3, Vue 2. */
import { code } from './code';

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RENAME: Record<string, string> = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', minlength: 'minLength',
  readonly: 'readOnly', autocomplete: 'autoComplete', autofocus: 'autoFocus', colspan: 'colSpan', rowspan: 'rowSpan',
  datetime: 'dateTime', srcset: 'srcSet', novalidate: 'noValidate', crossorigin: 'crossOrigin',
};
const BOOL = new Set(['checked', 'disabled', 'hidden', 'multiple', 'selected', 'required', 'open', 'readOnly', 'autoFocus', 'noValidate']);

const stripScripts = (html: string) => html.replace(/<script[\s\S]*?<\/script>/gi, '').trim();

const eventsOf = (api: unknown): string[] => {
  if (!Array.isArray(api)) return [];
  const found = new Set<string>();
  for (const row of api) {
    const cell = String(Array.isArray(row) ? row[0] : '');
    for (const m of cell.matchAll(/mg:[a-z-]+/g)) found.add(m[0]);
  }
  return [...found];
};

const handlerName = (event: string) => 'on' + event.slice(3).replace(/(^|-)([a-z])/g, (_, _a, c) => c.toUpperCase());

function styleToObj(value: string): string {
  const fields = value.split(';').map((s) => s.trim()).filter(Boolean).map((part) => {
    const i = part.indexOf(':');
    const key = part.slice(0, i).trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    const val = part.slice(i + 1).trim().replace(/'/g, "\\'");
    return `${key}: '${val}'`;
  });
  return `{ ${fields.join(', ')} }`;
}

function convertAttrs(raw: string): string {
  return raw.replace(/([^\s=\/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g, (full, name: string, dq?: string, sq?: string, bare?: string) => {
    if (!name || name === '/') return full;
    const value = dq ?? sq ?? bare;
    const jsx = RENAME[name.toLowerCase()] || name;
    if (value === undefined) return BOOL.has(jsx) ? jsx : name;
    if (jsx === 'style') return `style={${styleToObj(value)}}`;
    if (BOOL.has(jsx) && (value === '' || value === name || value === 'true')) return jsx;
    return `${jsx}="${value.replace(/"/g, '&quot;')}"`;
  });
}

/** HTML-фрагмент документации в JSX. */
export function toJsx(html: string): string {
  return stripScripts(html).replace(/<!--[\s\S]*?-->|<[^>]+>/g, (token) => {
    if (token.startsWith('<!--')) return `{/* ${token.slice(4, -3).trim()} */}`;
    if (token.startsWith('</')) return token;
    const m = /^<([a-zA-Z][\w:-]*)([\s\S]*?)(\/?)>$/.exec(token);
    if (!m) return token;
    const [, tag, raw, slash] = m;
    const attrs = convertAttrs(raw);
    const space = attrs && !attrs.startsWith(' ') ? ' ' + attrs : attrs;
    const self = Boolean(slash) || VOID.has(tag.toLowerCase());
    return `<${tag}${space}${self ? ' />' : '>'}`;
  });
}

function reactSnippet(jsx: string, events: string[]): string {
  if (!events.length) {
    return `'use client';\n\nexport function Demo() {\n  return (\n    ${jsx.split('\n').join('\n    ')}\n  );\n}`;
  }
  const hooks = events.map((event) => `  useMGEvent(ref, '${event}', (e) => {\n    console.log(e.detail);\n  });`).join('\n');
  return `'use client';\n\nimport { useRef } from 'react';\nimport { useMGEvent } from '@/kit';\n\nexport function Demo() {\n  const ref = useRef<HTMLDivElement>(null);\n${hooks}\n  return (\n    <div ref={ref}>\n      ${jsx.split('\n').join('\n      ')}\n    </div>\n  );\n}`;
}

function withEventAttr(html: string, events: string[], vue: boolean): string {
  if (!events.length) return html;
  const attrs = events.map((event) => (vue ? `@${event}="${handlerName(event)}"` : '')).filter(Boolean).join(' ');
  const at = html.search(/<[a-zA-Z]/);
  if (at < 0) return html;
  return html.replace(/<[a-zA-Z][^>]*>/, (tag) => tag.replace(/\/?>$/, (end) => ` ${attrs}${end}`));
}

function vueScript(events: string[], mode: 'vue3' | 'vue2-options' | 'vue2-composition'): string {
  const methods = events.map((event) => `    ${handlerName(event)}(e) {\n      console.log(e.detail);\n    },`).join('\n');
  if (!events.length && mode !== 'vue2-composition') return '';
  if (mode === 'vue3') {
    const fns = events.map((event) => `function ${handlerName(event)}(e: CustomEvent) {\n  console.log(e.detail);\n}`).join('\n');
    return `<script setup lang="ts">\n${fns}\n</script>\n\n`;
  }
  if (mode === 'vue2-options') {
    return `<script>\nexport default {\n  methods: {\n${methods || '    // разметка без событий кита'}\n  },\n};\n</script>\n\n`;
  }
  const fns = events.map((event) => `    function ${handlerName(event)}(e) {\n      console.log(e.detail);\n    }`).join('\n');
  const ret = events.map(handlerName).join(', ');
  return `<script>\n// Vue 2.7: import { defineComponent } from 'vue';\n// Vue 2.6: import { defineComponent } from '@vue/composition-api';\nimport { defineComponent } from 'vue';\n\nexport default defineComponent({\n  setup() {\n${fns || '    // разметка без событий кита'}\n    return { ${ret} };\n  },\n});\n</script>\n\n`;
}

function scriptSnippet(source: string, target: 'html' | 'react' | 'vue3' | 'vue2'): string {
  const body = source.replace(/\bMG\.toast\(/g, 'toast(').replace(/\bMG\.dialog\./g, target === 'vue2' ? 'this.$mg.dialog.' : 'dialog.');
  if (target === 'html') return source;
  if (target === 'react') {
    const usesToast = source.includes('toast') || source.includes('MG.toast');
    return `'use client';\n\nimport { ${usesToast ? 'toast' : 'loadMG'} } from '@/kit';\n\nexport function Demo() {\n  return (\n    <button type="button" className="mg-btn" onClick={() => {\n      ${body.split('\n').join('\n      ')}\n    }}>\n      Показать\n    </button>\n  );\n}`;
  }
  if (target === 'vue3') {
    return `<script setup lang="ts">\nimport { useToast } from '@/kit/vue3';\n\nconst { toast } = useToast();\n\nfunction run() {\n  ${body.split('\n').join('\n  ')}\n}\n</script>\n\n<template>\n  <button class="mg-btn" type="button" @click="run">Показать</button>\n</template>`;
  }
  return `<script>\nexport default {\n  methods: {\n    async run() {\n      ${body.replace(/\btoast\(/g, 'await this.$mg.toast(').split('\n').join('\n      ')}\n    },\n  },\n};\n</script>\n\n<template>\n  <button class="mg-btn" type="button" @click="run">Показать</button>\n</template>`;
}

const tab = (id: string, label: string) => `<button type="button" data-usage-tab="${id}" aria-selected="${id === 'html'}">${label}</button>`;
const panel = (id: string, body: string) => `<div data-usage-panel="${id}"${id === 'html' ? '' : ' hidden'}>${body}</div>`;

/** Раздел «Использование» для страницы компонента или блока. */
export function usageSection(page: { usage?: string; examples?: { html?: string }[]; api?: unknown; html?: string; [key: string]: unknown }): string {
  const raw = String(page.usage || page.examples?.[0]?.html || page.html || '').trim();
  if (!raw) return '';
  const htmlSource = stripScripts(raw);
  const markup = /<[a-z!]/i.test(htmlSource);
  let html: string;
  let react: string;
  let vue3: string;
  let vue2: string;
  if (markup) {
    const events = eventsOf(page.api);
    const jsx = toJsx(htmlSource);
    const vueHtml = withEventAttr(htmlSource, events, true);
    html = code(htmlSource, 'html');
    react = code(reactSnippet(jsx, events), 'tsx', 'Demo.tsx');
    vue3 = code(`${vueScript(events, 'vue3')}<template>\n  ${vueHtml.split('\n').join('\n  ')}\n</template>`, 'vue', 'Demo.vue');
    vue2 = code(
      `<!-- Options API -->\n${vueScript(events, 'vue2-options')}<template>\n  ${vueHtml.split('\n').join('\n  ')}\n</template>\n\n<!-- Composition API, Vue 2.7 и 2.6 -->\n${vueScript(events, 'vue2-composition')}<template>\n  ${vueHtml.split('\n').join('\n  ')}\n</template>`,
      'vue',
      'Demo.vue',
    );
  } else {
    html = code(scriptSnippet(raw, 'html'), 'js');
    react = code(scriptSnippet(raw, 'react'), 'tsx', 'Demo.tsx');
    vue3 = code(scriptSnippet(raw, 'vue3'), 'vue', 'Demo.vue');
    vue2 = code(scriptSnippet(raw, 'vue2'), 'vue', 'Demo.vue');
  }
  return `<h2 id="ispolzovanie"><a class="dx-anchor" href="#" data-to="ispolzovanie">Использование</a></h2>
    <div class="dx-usage" data-usage>
      <p class="dx-usage__note">Подключение один раз, дальше разметка общая. <a class="mg-link" href="/docs/install">Установка</a></p>
      <div class="dx-usage__tabs" role="tablist" aria-label="Фреймворк">${tab('html', 'HTML')}${tab('react', 'React')}${tab('vue3', 'Vue 3')}${tab('vue2', 'Vue 2')}</div>
      ${panel('html', html)}${panel('react', react)}${panel('vue3', vue3)}${panel('vue2', vue2)}
    </div>`;
}
