/* Страница «Логотип»: пять вариантов MGC GROUP, правила и примеры отображения. */
import { DOCS as D } from './registry';
import { code } from './code';
import { ic } from '../kit/util';
import { logoSvg, LOGO_MIN_HEIGHT, type LogoVariant } from '../kit/logo/logo';
import { H2, table, note, head } from './ui';

const VARIANTS: [LogoVariant, string, string][] = [
  ['horizontal', 'Горизонтальный', 'Основной. Шапка приложения, подвал документа, письма.'],
  ['vertical', 'Вертикальный', 'Экран входа, заставка, титул. Там, где есть высота и мало ширины.'],
  ['mark', 'Знак', 'Свёрнутое боковое меню, фавикон, иконка приложения, загрузчик.'],
  ['mgc-horizontal', 'MGC, горизонтальный', 'Короткая версия без слова GROUP для узких мест.'],
  ['mgc-vertical', 'MGC, вертикальный', 'Короткая версия без слова GROUP, когда нужна компактная высота.'],
];

const L = (v: LogoVariant, h: number, cls = '') => logoSvg(v, { height: h, className: cls, title: 'MGC GROUP' });

const sizeCell = (v: LogoVariant) => `${LOGO_MIN_HEIGHT[v]} px`;

D.add({
  id: 'logo', type: 'doc', group: 'Начало работы', title: 'Логотип', order: 45, wide: true,
  keywords: 'логотип бренд mgc group знак mark horizontal vertical фавикон охранное поле',
  render() {
    return `
    ${head('Логотип', 'Пять вариантов логотипа MGC GROUP из брендбука. Все векторы красятся через <code>color</code>, поэтому одна разметка работает в светлой и тёмной теме и на цветных фонах.')}
    <div class="dx-prose">
      ${H2('varianty', 'Варианты')}
      <div class="dx-lg-grid">
        ${VARIANTS.map(
          ([v, name, text]) => `
          <figure class="dx-lg-card mg-glass-1">
            <div class="dx-lg-card__view" data-v="${v}">${L(v, v.includes('vertical') ? 72 : v === 'mark' ? 56 : 40)}</div>
            <figcaption><strong>${name}</strong> <code>${v}</code><span class="mg-sub">${text}</span></figcaption>
          </figure>`
        ).join('')}
      </div>

      ${H2('fony', 'Цвет и фон')}
      <p>Логотип наследует цвет текста. Основной случай: чёрный на светлом и белый на тёмном. На красном фирменном, на фото и любом цветном фоне только белый. Фирменный красный применяется к знаку, и только на нейтральном светлом или тёмном фоне.</p>
      <div class="dx-lg-tiles">
        <div class="dx-lg-tile" data-bg="white">${L('horizontal', 36)}<small>Чёрный на светлом</small></div>
        <div class="dx-lg-tile" data-bg="dark">${L('horizontal', 36)}<small>Белый на тёмном</small></div>
        <div class="dx-lg-tile" data-bg="red">${L('horizontal', 36)}<small>Белый на красном</small></div>
        <div class="dx-lg-tile" data-bg="photo">${L('horizontal', 36)}<small>Белый на фото</small></div>
        <div class="dx-lg-tile" data-bg="white">${L('mark', 48, 'mg-logo--brand')}<small>Знак в фирменном красном</small></div>
        <div class="dx-lg-tile" data-bg="dark">${L('mark', 48, 'mg-logo--brand')}<small>Знак в красном на тёмном</small></div>
      </div>

      ${H2('razmery', 'Размеры и охранное поле')}
      ${table(
        ['Вариант', 'Минимальная высота', 'Пример'],
        VARIANTS.map(([v, name]) => [`${name} <code>${v}</code>`, sizeCell(v), L(v, LOGO_MIN_HEIGHT[v])])
      )}
      <p class="mg-sub" style="margin-top:var(--mg-s2);font-size:var(--mg-fs-sm)">Для горизонтальных версий и знака значения из брендбука. Для вертикальных версий кит рекомендует 32 px, чтобы текст оставался читаемым.</p>
      <div class="dx-lg-clear">
        <div class="dx-lg-clear__box">${L('horizontal', 44)}</div>
        <div class="dx-lg-clear__text">
          <strong>Охранное поле</strong>
          <p>С каждой стороны от логотипа нужно свободное место не меньше высоты буквы «M». На схеме поле показано пунктиром. Внутри него не размещайте текст, рамки и края экрана.</p>
        </div>
      </div>

      ${H2('primery', 'Как это выглядит в интерфейсе')}

      <h3 id="p-topbar">Шапка приложения</h3>
      <div class="dx-lg-demo mg-glass-1">
        <div class="dx-lg-bar">
          ${L('horizontal', 22)}
          <nav class="dx-lg-bar__nav" aria-label="Пример"><span aria-current="page">Заявки</span><span>Оборудование</span><span>Отчёты</span></nav>
          <span class="dx-lg-bar__sp"></span>
          <span class="mg-avatar" aria-hidden="true">ИП</span>
        </div>
      </div>

      <h3 id="p-sidebar">Боковое меню: полное и свёрнутое</h3>
      <div class="dx-lg-demo dx-lg-demo--row">
        <div class="dx-lg-side mg-glass-1">
          <div class="dx-lg-side__logo">${L('horizontal', 22)}</div>
          <span class="dx-lg-side__i" data-on>${ic('home')}Сводка</span>
          <span class="dx-lg-side__i">${ic('clipboard')}Заявки</span>
          <span class="dx-lg-side__i">${ic('factory')}Оборудование</span>
        </div>
        <div class="dx-lg-side dx-lg-side--rail mg-glass-1">
          <div class="dx-lg-side__logo">${L('mark', 24, 'mg-logo--brand')}</div>
          <span class="dx-lg-side__i" data-on>${ic('home')}</span>
          <span class="dx-lg-side__i">${ic('clipboard')}</span>
          <span class="dx-lg-side__i">${ic('factory')}</span>
        </div>
      </div>

      <h3 id="p-login">Экран входа</h3>
      <div class="dx-lg-demo dx-lg-demo--center">
        <div class="dx-lg-login mg-glass-2">
          ${L('vertical', 84)}
          <div class="mg-stack" style="gap:var(--mg-s3);width:100%">
            <input class="mg-input" placeholder="Табельный номер" aria-label="Табельный номер">
            <input class="mg-input" type="password" placeholder="Пароль" aria-label="Пароль">
            <button class="mg-btn mg-btn--primary" type="button">Войти</button>
          </div>
        </div>
      </div>

      <h3 id="p-loader">Загрузчик</h3>
      <div class="dx-lg-demo dx-lg-demo--center">
        <div class="dx-lg-loader" role="status" aria-label="Загрузка">
          <i class="dx-lg-loader__ring"></i>
          ${L('mark', 36)}
        </div>
      </div>

      <h3 id="p-favicon">Фавикон и иконка приложения</h3>
      <div class="dx-lg-demo dx-lg-demo--center">
        <div class="dx-lg-fav">
          ${[16, 32, 48, 64].map((s) => `<span class="dx-lg-fav__i" data-th="light" style="--s:${s}px">${L('mark', Math.round(s * 0.62), 'mg-logo--brand')}</span>`).join('')}
          ${[16, 32, 48, 64].map((s) => `<span class="dx-lg-fav__i" data-th="dark" style="--s:${s}px">${L('mark', Math.round(s * 0.62), 'mg-logo--brand')}</span>`).join('')}
        </div>
      </div>

      <h3 id="p-footer">Подвал</h3>
      <div class="dx-lg-demo">
        <div class="dx-lg-foot mg-glass-1">
          ${L('mgc-horizontal', 20)}
          <span class="mg-sub">© MGC GROUP. Внутренняя система, версия 0.1</span>
        </div>
      </div>

      ${H2('pravila', 'Правила')}
      <div class="dx-lg-rules">
        <section class="dx-lg-rule" data-ok>
          <h3>${ic('check-circle')} Делайте</h3>
          <ul>
            <li>Держите минимальную высоту: 20 px для горизонтального и 16 px для знака.</li>
            <li>Оставляйте охранное поле не меньше высоты буквы «M» со всех сторон.</li>
            <li>На фото и на цветном фоне ставьте белую версию.</li>
            <li>Меняйте цвет только через <code>color</code> родителя.</li>
          </ul>
        </section>
        <section class="dx-lg-rule" data-no>
          <h3>${ic('x-circle')} Не делайте</h3>
          <ul>
            <li>Не перекрашивайте логотип в цвета дополнительной палитры.</li>
            <li>Не растягивайте, не поворачивайте, не добавляйте тени и свечение.</li>
            <li>Не набирайте «MGC GROUP» шрифтом вместо логотипа.</li>
            <li>Не используйте красный знак на красных и цветных кнопках, чтобы красный в цеху оставался сигналом тревоги.</li>
          </ul>
        </section>
      </div>

      ${H2('podklyuchenie', 'Подключение')}
      <p>Компонент <code>Logo</code> входит в кит. Спрайт иконок для него не нужен: контуры вшиты в SVG.</p>
      ${code(
        `import { Logo } from '@/kit';

<Logo />                                    {/* horizontal, 24 px */}
<Logo variant="vertical" height={72} />
<Logo variant="mark" className="mg-logo--brand" title="MGC GROUP" />`,
        'tsx',
        'React'
      )}
      <p>Без React используйте строку из <code>logoSvg</code>. Она безопасна для серверного рендера.</p>
      ${code(
        `import { logoSvg } from '@/kit';

element.innerHTML = logoSvg('horizontal', { height: 24, title: 'MGC GROUP' });`,
        'ts',
        'Без фреймворка'
      )}
      ${table(
        ['Класс или параметр', 'Что делает'],
        [
          ['<code>variant</code>', '<code>horizontal</code>, <code>vertical</code>, <code>mark</code>, <code>mgc-horizontal</code>, <code>mgc-vertical</code>'],
          ['<code>height</code>', 'Высота в пикселях. Ширина считается из пропорций. Без неё работает <code>--mg-logo-h</code> (24 px).'],
          ['<code>title</code>', 'Подпись для скринридера. Без неё логотип считается декоративным и скрыт от него.'],
          ['<code>.mg-logo--brand</code>', 'Фирменный красный. Только для знака на нейтральном фоне.'],
          ['<code>.mg-logo--white</code>, <code>.mg-logo--black</code>', 'Принудительно белый или чёрный.'],
          ['<code>.mg-logo--sm / md / lg / xl</code>', 'Высота 20, 28, 40 и 64 px.'],
        ]
      )}
      ${note('info', 'Откуда векторы', 'Контуры взяты из брендбука MGC GROUP через страницу UI-кита коллег. Если у вас есть исходные SVG, замените файл <code>src/kit/logo/paths.ts</code>, остальное подхватится само.')}
    </div>`;
  },
});
