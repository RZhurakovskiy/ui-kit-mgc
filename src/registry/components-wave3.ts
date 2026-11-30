// @ts-nocheck
import { DOCS as D } from './registry';

D.add({
  id: 'toggle', type: 'component', group: 'Действия', title: 'Тумблер', name: 'Toggle', cls: '.mg-toggle', js: 'toggle', isNew: true,
  desc: 'Кнопка с залипанием: нажали, и она остаётся нажатой. Для одного независимого режима, не для пары «вкл / выкл» как у переключателя.',
  examples: [{
    title: 'Только аварии',
    html: `<button class="mg-toggle" type="button" data-mg="toggle" aria-pressed="false">Только аварии</button>`,
  }],
  usage: `<button class="mg-toggle" type="button" data-mg="toggle" aria-pressed="false">Только аварии</button>\n\n<script>\n  el.addEventListener('mg:change', (e) => console.log(e.detail.pressed))\n</script>`,
  api: [['aria-pressed', 'атрибут', 'true, когда кнопка залипла.'], ['mg:change', 'событие', '<code>detail.pressed</code>: новое состояние.']],
  a11y: [['Space / Enter', 'Переключает кнопку'], ['aria-pressed', 'Состояние объявляется как нажато или не нажато']],
  tokens: ['--mg-press', '--mg-line'],
});

D.add({
  id: 'toggle-group', type: 'component', group: 'Действия', title: 'Группа тумблеров', name: 'Toggle group', cls: '.mg-togglegroup', js: 'togglegroup', isNew: true,
  desc: 'Несколько залипающих кнопок в одной обойме. По умолчанию выбрана одна, с data-multiple можно несколько.',
  examples: [
    { title: 'Один вид', html: `<div class="mg-togglegroup" data-mg="togglegroup" role="group" aria-label="Вид списка">
        <button class="mg-toggle" type="button" data-value="list" aria-pressed="true">Список</button>
        <button class="mg-toggle" type="button" data-value="tiles">Плитки</button>
        <button class="mg-toggle" type="button" data-value="map">Карта</button>
      </div>` },
    { title: 'Несколько смен', html: `<div class="mg-togglegroup" data-mg="togglegroup" data-multiple role="group" aria-label="Смены">
        <button class="mg-toggle" type="button" data-value="1" aria-pressed="true">1</button>
        <button class="mg-toggle" type="button" data-value="2">2</button>
        <button class="mg-toggle" type="button" data-value="3">3</button>
      </div>` },
  ],
  usage: `<div class="mg-togglegroup" data-mg="togglegroup" role="group" aria-label="Вид">\n  <button class="mg-toggle" type="button" data-value="list" aria-pressed="true">Список</button>\n  <button class="mg-toggle" type="button" data-value="tiles">Плитки</button>\n</div>\n\n<!-- несколько сразу -->\n<div class="mg-togglegroup" data-mg="togglegroup" data-multiple>\n  <button class="mg-toggle" type="button" data-value="1">1</button>\n</div>`,
  api: [['data-multiple', 'атрибут', 'Можно держать несколько кнопок нажатыми.'], ['data-value', 'атрибут', 'Значение кнопки в событии.'], ['mg:change', 'событие', '<code>detail.value</code>: строка или массив строк.']],
  a11y: [['role="group"', 'Группа объявляется вместе'], ['aria-pressed', 'У каждой кнопки своё состояние']],
  tokens: ['--mg-field', '--mg-raise'],
});

D.add({
  id: 'button-group', type: 'component', group: 'Действия', title: 'Группа кнопок', name: 'Button group', cls: '.mg-btngroup', isNew: true,
  desc: 'Кнопки, склеенные в один блок. Поведения нет: это только форма, действия остаются на самих кнопках.',
  examples: [{
    title: 'Шаг по сменам',
    html: `<div class="mg-btngroup" role="group" aria-label="Смена">
        <button class="mg-btn" type="button">Назад</button>
        <button class="mg-btn" type="button">Сегодня</button>
        <button class="mg-btn" type="button">Дальше</button>
      </div>`,
  }],
  usage: `<div class="mg-btngroup" role="group" aria-label="Смена">\n  <button class="mg-btn" type="button">Назад</button>\n  <button class="mg-btn" type="button">Сегодня</button>\n  <button class="mg-btn" type="button">Дальше</button>\n</div>`,
  api: [['.mg-btngroup', 'класс', 'Склеивает дочерние .mg-btn, убирая двойную границу.']],
  a11y: [['role="group"', 'Подпись группы через aria-label']],
  tokens: ['--mg-r-sm'],
});

D.add({
  id: 'input-group', type: 'component', group: 'Формы', title: 'Поле с приставкой', name: 'Input group', cls: '.mg-inputgroup', isNew: true,
  desc: 'Поле и подпись по краям в одной рамке: единица измерения, префикс кода, короткая команда.',
  examples: [{
    title: 'Код линии и выпуск', layout: 'col',
    html: `<div class="mg-inputgroup"><span class="mg-inputgroup__addon">КЛ-</span><input class="mg-input" inputmode="numeric" value="22" aria-label="Номер линии"></div>
      <div class="mg-inputgroup"><input class="mg-input" inputmode="numeric" value="148" aria-label="Выпуск"><span class="mg-inputgroup__addon">шт/мин</span></div>`,
  }],
  usage: `<div class="mg-inputgroup">\n  <span class="mg-inputgroup__addon">КЛ-</span>\n  <input class="mg-input" aria-label="Номер линии">\n</div>`,
  api: [['.mg-inputgroup__addon', 'класс', 'Текст или кнопка слева либо справа от поля.']],
  a11y: [['aria-label', 'У поля без видимой подписи нужна своя подпись']],
  tokens: ['--mg-field', '--mg-line'],
});

D.add({
  id: 'data-table', type: 'component', group: 'Данные', title: 'Таблица с фильтром', name: 'Data table', cls: '.mg-table', js: 'datatable', isNew: true,
  desc: 'Та же таблица, плюс строка поиска и страницы. Сортировка и выбор строк остаются у data-mg="table".',
  examples: [{
    title: 'Линии, по две на страницу', layout: 'block',
    html: `<div data-mg="table datatable" data-page-size="2">
        <div class="mg-tablebar">
          <input class="mg-input" data-table-filter placeholder="Фильтр" aria-label="Фильтр таблицы">
          <div class="mg-table-pager"><span data-table-range></span><button class="mg-btn mg-btn--sm" type="button" data-table-prev>Назад</button><button class="mg-btn mg-btn--sm" type="button" data-table-next>Дальше</button></div>
        </div>
        <div class="mg-table-wrap"><table class="mg-table"><thead><tr><th data-sort="text">Линия</th><th class="num" data-sort="num">Выпуск</th></tr></thead><tbody>
          <tr><td>Альфа</td><td class="num">120</td></tr>
          <tr><td>Бета</td><td class="num">80</td></tr>
          <tr><td>Гамма</td><td class="num">40</td></tr>
        </tbody></table></div>
      </div>`,
  }],
  usage: `<div data-mg="table datatable" data-page-size="10">\n  <input class="mg-input" data-table-filter aria-label="Фильтр">\n  <table class="mg-table">…</table>\n  <span data-table-range></span>\n  <button type="button" data-table-prev>Назад</button>\n  <button type="button" data-table-next>Дальше</button>\n</div>`,
  api: [
    ['data-page-size', 'атрибут', 'Сколько строк на странице. По умолчанию 5.'],
    ['data-table-filter', 'атрибут', 'Поле: оставляет строки, в тексте которых есть запрос.'],
    ['data-table-prev / next', 'атрибут', 'Кнопки страниц.'],
    ['mg:page', 'событие', '<code>detail.page</code> и <code>detail.total</code> после фильтра или перелистывания.'],
  ],
  a11y: [['aria-label у фильтра', 'Поле поиска называется отдельно от таблицы'], ['disabled', 'Кнопки страниц гаснут на краях']],
  tokens: ['--mg-line', '--mg-sub'],
});
