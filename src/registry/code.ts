/* Блоки кода для страниц документации: лёгкая подсветка без зависимостей. */
import { esc, ic } from '../kit/util';

type Lang = 'tsx' | 'ts' | 'js' | 'json' | 'bash' | 'css' | 'html' | 'vue' | 'text';
type Rule = [cls: string, re: RegExp];

const STR = /'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/y;
const NUM = /\b\d+(?:\.\d+)?(?:px|%|ms|s|rem|em)?\b/y;
const KW = /\b(?:import|from|export|default|const|let|var|function|return|type|interface|extends|implements|async|await|new|if|else|as|typeof|void|null|undefined|true|false|satisfies|declare|global|readonly)\b/y;

const RULES: Record<Lang, Rule[]> = {
  ts: [['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y], ['str', STR], ['kw', KW], ['num', NUM]],
  tsx: [
    ['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y],
    ['str', STR],
    ['tag', /<\/?[A-Za-z][\w.-]*/y],
    ['kw', KW],
    ['num', NUM],
    ['attr', /\b[a-zA-Z][\w:-]*(?==)/y],
  ],
  js: [['com', /\/\/[^\n]*|\/\*[\s\S]*?\*\//y], ['str', STR], ['kw', KW], ['num', NUM]],
  vue: [
    ['com', /<!--[\s\S]*?-->|\/\/[^\n]*/y],
    ['str', STR],
    ['tag', /<\/?[A-Za-z][\w.-]*/y],
    ['kw', KW],
    ['num', NUM],
    ['attr', /[:@#]?\b[a-zA-Z][\w:.-]*(?==)/y],
  ],
  json: [['attr', /"(?:\\.|[^"\\\n])*"(?=\s*:)/y], ['str', STR], ['kw', /\b(?:true|false|null)\b/y], ['num', NUM]],
  bash: [['com', /#[^\n]*/y], ['str', STR], ['attr', /(?<=\s)--?[a-zA-Z][\w-]*/y], ['kw', /\b(?:npm|npx|pnpm|yarn|cd|mkdir|cp|git)\b/y]],
  css: [['com', /\/\*[\s\S]*?\*\//y], ['str', STR], ['kw', /@[\w-]+/y], ['attr', /--?[a-zA-Z][\w-]*(?=\s*:)/y], ['num', NUM]],
  html: [['com', /<!--[\s\S]*?-->/y], ['str', STR], ['tag', /<\/?[A-Za-z][\w-]*/y], ['attr', /\b[a-zA-Z][\w:-]*(?==)/y]],
  text: [],
};

function highlight(code: string, lang: Lang): string {
  const rules = RULES[lang] ?? [];
  let out = '';
  let i = 0;
  outer: while (i < code.length) {
    for (const [cls, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length) {
        out += `<span class="tk-${cls}">${esc(m[0])}</span>`;
        i += m[0].length;
        continue outer;
      }
    }
    out += esc(code[i]);
    i++;
  }
  return out;
}

const dedent = (s: string) => {
  const lines = s.replace(/^\n+|\s+$/g, '').split('\n');
  const min = Math.min(...lines.filter((l) => l.trim()).map((l) => (l.match(/^ */) as RegExpMatchArray)[0].length));
  return lines.map((l) => l.slice(Number.isFinite(min) ? min : 0)).join('\n');
};

/**
 * Блок кода с именем файла и кнопкой копирования.
 * В отличие от кода под демо компонентов, эти блоки всегда показываются.
 */
export function code(source: string, lang: Lang = 'tsx', file?: string): string {
  const text = dedent(source);
  const copy = `<button class="mg-btn mg-btn--sm mg-btn--ghost dx-copy" type="button" data-mg-copy="${esc(text)}" aria-label="Копировать код">${ic('copy')}<span data-label>Копировать</span></button>`;
  const head = file ? `<div class="dx-file__name"><span>${esc(file)}</span></div>` : '';
  return `<figure class="dx-file mg-glass-1" data-lang="${lang}">${head}<div class="dx-file__body">${copy}<pre class="dx-pre"><code>${highlight(text, lang)}</code></pre></div></figure>`;
}
