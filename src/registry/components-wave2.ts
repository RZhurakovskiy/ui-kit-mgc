// @ts-nocheck
import { DOCS as D } from './registry';
import { ic } from '../kit/util';
/* Вторая волна: комбобокс, дата и период, теги, загрузка файлов, PIN, ОК/НОК, шаги, раскрывающийся блок, карточка при наведении, палитра команд */

const OPTS = (items: string[]) => items.map((t) => `<div class="mg-menu-item" role="option" data-value="${t}">${t}</div>`).join('');

D.add({
  id: 'combobox', type: 'component', group: 'Формы', title: 'Комбобокс', name: 'Combobox', cls: '.mg-combobox', js: 'combobox', isNew: true,
  desc: 'Поле с подсказками: пишете текст, список фильтруется на лету. Подходит для длинных справочников, где обычный выбор неудобен.',
  examples: [
    { title: 'Поиск по справочнику', layout: 'block', html: `
      <div class="mg-field" style="max-width:340px;margin-inline:auto">
        <label class="mg-label" for="cb-1">Линия</label>
        <div class="mg-combobox" data-mg="combobox" data-open-on-focus>
          <div class="mg-input-wrap">${ic('search')}<input class="mg-input" id="cb-1" placeholder="Начните вводить" autocomplete="off"></div>
          <div class="mg-listbox-pop mg-listbox mg-glass-3"><div role="listbox" aria-label="Линии">${OPTS(['КЛ-11 Гофроагрегат', 'КЛ-22 Фленопечать', 'КЛ-23 Высечка', 'КЛ-31 Склейка', 'КЛ-41 Упаковка'])}</div></div>
        </div>
      </div>` },
  ],
  usage: `<div class="mg-combobox" data-mg="combobox" data-open-on-focus>\n  <div class="mg-input-wrap">\n    <svg class="mg-ic">…</svg>\n    <input class="mg-input" placeholder="Начните вводить">\n  </div>\n  <div class="mg-listbox-pop mg-listbox mg-glass-3">\n    <div role="listbox">\n      <div class="mg-menu-item" role="option" data-value="kl-11">КЛ-11</div>\n      <div class="mg-menu-item" role="option" data-value="kl-22">КЛ-22</div>\n    </div>\n  </div>\n</div>\n\n<script>\n  el.addEventListener('mg:select', (e) => console.log(e.detail.value))\n</script>`,
  api: [['data-open-on-focus', 'атрибут', 'Открывать список при фокусе, не дожидаясь ввода.'], ['data-empty="текст"', 'атрибут', 'Сообщение, когда ничего не найдено.'], ['data-value / data-label', 'атрибут', 'Значение варианта и текст, который попадёт в поле.'], ['mg:select', 'событие', '<code>detail.value</code> и <code>detail.item</code>: вариант выбран.']],
  a11y: [['role="combobox"', 'Поле получает combobox, список listbox, варианты option'], ['aria-activedescendant', 'Активный вариант указывается без переноса фокуса'], ['↑ ↓ Enter Esc', 'Полное управление с клавиатуры']],
  tokens: ['--mg-field', '--mg-hover', '--mg-glass-3'],
});

const tags = (id: string, list: string[]) => `
  <div class="mg-field" style="max-width:420px;margin-inline:auto">
    <label class="mg-label" for="${id}">Метки заказа</label>
    <div class="mg-tags" data-mg="tags" data-max="6">
      <input type="hidden" value="${list.join(',')}">
      <input class="mg-tags__input" id="${id}" placeholder="Введите и нажмите Enter" autocomplete="off">
    </div>
    <span class="mg-hint">Enter или запятая добавляют, Backspace убирает последнюю. До 6 меток.</span>
  </div>`;

D.add({
  id: 'tags', type: 'component', group: 'Формы', title: 'Ввод тегов', name: 'Tags', cls: '.mg-tags', js: 'tags', isNew: true,
  desc: 'Поле, в котором вводимые слова превращаются в удаляемые метки. Дубли отсеиваются, вставка списком через запятую разбивается сама.',
  examples: [
    { title: 'Метки с лимитом', layout: 'block', html: tags('tg-1', ['срочно', 'экспорт']) },
    { title: 'Метка только для чтения', layout: 'start', html: `<span class="mg-tag">Смена 2</span><span class="mg-tag">КЛ-22</span><span class="mg-tag">Простой</span>` },
  ],
  usage: `<div class="mg-tags" data-mg="tags" data-max="6">\n  <input type="hidden" name="labels" value="срочно,экспорт">\n  <input class="mg-tags__input" placeholder="Введите и нажмите Enter">\n</div>\n\n<!-- просто метка -->\n<span class="mg-tag">Смена 2</span>`,
  api: [['data-max="N"', 'атрибут', 'Максимум меток.'], ['input[type=hidden]', 'элемент', 'Хранит список через запятую: уходит вместе с формой.'], ['mg:tags', 'событие', '<code>detail.tags</code>: массив меток изменился.']],
  a11y: [['Кнопка удаления', 'У каждой метки есть кнопка с подписью «Удалить …»'], ['Backspace', 'Убирает последнюю метку с клавиатуры']],
  tokens: ['--mg-field', '--mg-hover', '--mg-focus'],
});

D.add({
  id: 'datepicker', type: 'component', group: 'Формы', title: 'Дата и период', name: 'DatePicker', cls: '.mg-calendar', js: 'datepicker', isNew: true,
  desc: 'Календарь в выпадающей панели: одна дата или период, быстрые пресеты, ограничение диапазона. Значение хранится в ISO, в поле показывается как ДД.ММ.ГГГГ.',
  examples: [
    { title: 'Одна дата', layout: 'block', html: `
      <div class="mg-field" style="max-width:260px;margin-inline:auto">
        <label class="mg-label" for="dp-1">Дата смены</label>
        <div data-mg="datepicker" data-min="2026-01-01"><div class="mg-input-wrap">${ic('calendar')}<input class="mg-input" id="dp-1" placeholder="ДД.ММ.ГГГГ" data-value="2026-11-30"></div><div class="mg-popover mg-calendar mg-glass-3" popover></div></div>
      </div>` },
    { title: 'Период с пресетами', layout: 'block', html: `
      <div class="mg-field" style="max-width:300px;margin-inline:auto">
        <label class="mg-label" for="dp-2">Отчётный период</label>
        <div data-mg="datepicker" data-range data-presets><div class="mg-input-wrap">${ic('calendar')}<input class="mg-input" id="dp-2" placeholder="Выберите период"></div><div class="mg-popover mg-calendar mg-glass-3" popover></div></div>
      </div>` },
  ],
  usage: `<div data-mg="datepicker" data-range data-presets data-min="2026-01-01">\n  <div class="mg-input-wrap">\n    <svg class="mg-ic">…</svg>\n    <input class="mg-input" placeholder="Выберите период" data-value="2026-11-01/2026-11-30">\n  </div>\n  <div class="mg-popover mg-calendar mg-glass-3" popover></div>\n</div>\n\n<script>\n  el.addEventListener('mg:date', (e) => console.log(e.detail.start, e.detail.end))\n</script>`,
  api: [['data-range', 'атрибут', 'Режим периода: два клика по датам.'], ['data-presets', 'атрибут', 'Кнопки «Сегодня», «7 дней», «30 дней», «Этот месяц» (только с периодом).'], ['data-min / data-max', 'атрибут', 'Границы в формате <code>ГГГГ-ММ-ДД</code>.'], ['input[data-value]', 'атрибут', 'Исходное и текущее значение в ISO. Период: <code>начало/конец</code>.'], ['mg:date', 'событие', '<code>detail.start</code>, <code>detail.end</code> в ISO или <code>null</code>.']],
  a11y: [['aria-selected', 'Выбранные даты помечены, сегодняшняя обведена'], ['Подписи', 'Кнопки месяцев с aria-label, заголовок объявляется через aria-live'], ['Enter / ↓', 'Открывают календарь с клавиатуры']],
  tokens: ['--mg-raise', '--mg-press', '--mg-hover', '--mg-glass-3'],
});

D.add({
  id: 'dropzone', type: 'component', group: 'Формы', title: 'Загрузка файлов', name: 'Dropzone', cls: '.mg-dropzone', js: 'dropzone', isNew: true,
  desc: 'Область для перетаскивания файлов с проверкой типа, размера и количества. Список принятых и отклонённых файлов показывается под областью.',
  examples: [
    { title: 'Несколько файлов с ограничениями', layout: 'block', html: `
      <div class="mg-dropzone" data-mg="dropzone" data-max-size="2" data-max-files="4" style="max-width:480px;margin-inline:auto">
        <div class="mg-dropzone__body">${ic('upload')}<span class="mg-dropzone__title">Перетащите файлы сюда</span><span class="mg-hint">PDF, PNG или CSV до 2 МБ, не больше 4 файлов</span></div>
        <input type="file" hidden multiple accept=".pdf,.csv,image/png">
        <ul class="mg-files" aria-live="polite"></ul>
      </div>` },
  ],
  usage: `<div class="mg-dropzone" data-mg="dropzone" data-max-size="2" data-max-files="4">\n  <div class="mg-dropzone__body">\n    <svg class="mg-ic">…</svg>\n    <span class="mg-dropzone__title">Перетащите файлы сюда</span>\n  </div>\n  <input type="file" hidden multiple accept=".pdf,.csv,image/png">\n  <ul class="mg-files"></ul>\n</div>\n\n<script>\n  el.addEventListener('mg:files', (e) => upload(e.detail.files))\n  el.addEventListener('mg:reject', (e) => console.warn(e.detail.rejected))\n</script>`,
  api: [['data-max-size="МБ"', 'атрибут', 'Максимальный размер одного файла.'], ['data-max-files="N"', 'атрибут', 'Максимум файлов. Без <code>multiple</code> по умолчанию 1.'], ['accept', 'атрибут', 'На <code>input[type=file]</code>: расширения и MIME-типы.'], ['mg:files', 'событие', '<code>detail.files</code>: актуальный список.'], ['mg:reject', 'событие', '<code>detail.rejected</code>: файлы и причины отказа.']],
  a11y: [['role="button"', 'Область фокусируется и открывает выбор по Enter и Пробелу'], ['aria-live', 'Список файлов объявляется при изменении'], ['Ошибки', 'Причина отказа выводится текстом рядом с файлом']],
  tokens: ['--mg-field', '--mg-line-strong', '--mg-err'],
});

D.add({
  id: 'pin', type: 'component', group: 'Формы', title: 'PIN-код', name: 'Pin', cls: '.mg-pin', js: 'pin', isNew: true,
  desc: 'Ввод короткого кода по ячейкам: автопереход, вставка целиком, маскирование. На терминале ячейки увеличиваются под палец.',
  examples: [
    { title: 'Код из 4 цифр', layout: 'start', html: `<div class="mg-pin" data-mg="pin" data-length="4"><input type="hidden" name="pin"></div>` },
    { title: 'Табельный номер, маскированный', layout: 'start', html: `<div class="mg-pin" data-mg="pin" data-length="6" data-mask></div>` },
  ],
  usage: `<div class="mg-pin" data-mg="pin" data-length="6" data-mask>\n  <input type="hidden" name="pin">\n</div>\n\n<script>\n  el.addEventListener('mg:complete', (e) => check(e.detail.value))\n  el.__mg.pin.clear() // сбросить после ошибки\n</script>`,
  api: [['data-length="N"', 'атрибут', 'Число ячеек (по умолчанию 4).'], ['data-mask', 'атрибут', 'Скрывать вводимые символы.'], ['data-mode="text"', 'атрибут', 'Разрешить буквы, по умолчанию только цифры.'], ['data-invalid', 'атрибут', 'Подсвечивает ячейки красным (ошибка кода).'], ['mg:complete', 'событие', '<code>detail.value</code>: заполнены все ячейки.']],
  a11y: [['aria-label', 'Каждая ячейка подписана «Символ n из N»'], ['autocomplete', 'Первая ячейка принимает одноразовый код из SMS'], ['← → Backspace', 'Перемещение между ячейками с клавиатуры']],
  tokens: ['--mg-field', '--mg-focus', '--mg-err'],
});

D.add({
  id: 'verdict', type: 'component', group: 'Формы', title: 'Вердикт ОК / НОК', name: 'Verdict', cls: '.mg-verdict', js: false, isNew: true,
  desc: 'Крупный переключатель результата контроля для оператора. Две большие зоны нажатия, зелёная и красная, без возможности промахнуться.',
  examples: [
    { title: 'Контроль качества', layout: 'start', html: `
      <div class="mg-verdict" role="radiogroup" aria-label="Результат контроля">
        <label><input type="radio" name="vd-1" value="ok"><span data-tone="ok">ОК</span></label>
        <label><input type="radio" name="vd-1" value="nok"><span data-tone="err">НОК</span></label>
      </div>` },
    { title: 'Три исхода', layout: 'start', html: `
      <div class="mg-verdict" role="radiogroup" aria-label="Решение">
        <label><input type="radio" name="vd-2" value="ok" checked><span data-tone="ok">Годен</span></label>
        <label><input type="radio" name="vd-2" value="rework"><span>Доработка</span></label>
        <label><input type="radio" name="vd-2" value="nok"><span data-tone="err">Брак</span></label>
      </div>` },
  ],
  usage: `<div class="mg-verdict" role="radiogroup" aria-label="Результат контроля">\n  <label><input type="radio" name="qc" value="ok"><span data-tone="ok">ОК</span></label>\n  <label><input type="radio" name="qc" value="nok"><span data-tone="err">НОК</span></label>\n</div>`,
  api: [['span[data-tone="ok | err"]', 'атрибут', 'Цвет выбранного исхода. Без тона вариант нейтральный.'], ['[data-density="terminal"]', 'контекст', 'Кнопки вырастают до 64 px по высоте.']],
  a11y: [['radiogroup', 'Нативные radio, управление стрелками из коробки'], ['Не только цвет', 'Исход всегда подписан словом']],
  tokens: ['--mg-ok-solid', '--mg-err-solid', '--mg-raise'],
});

D.add({
  id: 'steps', type: 'component', group: 'Навигация', title: 'Шаги', name: 'Steps', cls: '.mg-steps', js: false, isNew: true,
  desc: 'Индикатор прохождения многошагового процесса: настройка линии, запуск заказа, приёмка. Состояние каждого шага задаётся атрибутом.',
  examples: [
    { title: 'Горизонтальные', layout: 'block', html: `
      <ol class="mg-steps" aria-label="Запуск заказа" style="max-width:560px;margin-inline:auto">
        <li data-state="done"><span class="mg-steps__dot"></span><span class="mg-steps__label">Рецептура</span></li>
        <li data-state="done"><span class="mg-steps__dot"></span><span class="mg-steps__label">Материалы</span></li>
        <li data-state="current" aria-current="step"><span class="mg-steps__dot"></span><span class="mg-steps__label">Настройка</span></li>
        <li><span class="mg-steps__dot"></span><span class="mg-steps__label">Запуск</span></li>
      </ol>` },
    { title: 'Вертикальные с подсказками и ошибкой', layout: 'block', html: `
      <ol class="mg-steps" data-orientation="vertical" style="max-width:320px;margin-inline:auto">
        <li data-state="done"><span class="mg-steps__dot"></span><span class="mg-steps__label">Приёмка<span class="mg-steps__hint">08:12, Петров</span></span></li>
        <li data-state="error"><span class="mg-steps__dot"></span><span class="mg-steps__label">Проверка качества<span class="mg-steps__hint">Отклонение по толщине</span></span></li>
        <li><span class="mg-steps__dot"></span><span class="mg-steps__label">Отгрузка</span></li>
      </ol>` },
  ],
  usage: `<ol class="mg-steps" aria-label="Запуск заказа">\n  <li data-state="done"><span class="mg-steps__dot"></span><span class="mg-steps__label">Рецептура</span></li>\n  <li data-state="current" aria-current="step"><span class="mg-steps__dot"></span><span class="mg-steps__label">Настройка</span></li>\n  <li><span class="mg-steps__dot"></span><span class="mg-steps__label">Запуск</span></li>\n</ol>`,
  api: [['li[data-state]', 'атрибут', '<code>done</code>, <code>current</code>, <code>error</code>. Без атрибута шаг ожидает.'], ['data-orientation="vertical"', 'атрибут', 'Вертикальный вариант с подсказками.'], ['.mg-steps__hint', 'класс', 'Вторая строка под названием шага.']],
  a11y: [['ol', 'Шаги лежат в упорядоченном списке'], ['aria-current="step"', 'Текущий шаг помечается явно'], ['Не только цвет', 'Состояние дублируется значком ✓ и !']],
  tokens: ['--mg-ink', '--mg-ok-solid', '--mg-err-solid', '--mg-line-strong'],
});

D.add({
  id: 'collapsible', type: 'component', group: 'Навигация', title: 'Раскрывающийся блок', name: 'Collapsible', cls: '.mg-collapse', js: 'collapsible', isNew: true,
  desc: 'Один блок, который можно свернуть: расширенные фильтры, подробности заказа. В отличие от аккордеона, работает сам по себе.',
  examples: [
    { title: 'Дополнительные параметры', layout: 'block', html: `
      <div data-mg="collapsible" style="max-width:420px;margin-inline:auto">
        <button class="mg-btn" type="button" data-collapsible-trigger>Дополнительные параметры${ic('chevron-down')}</button>
        <div class="mg-collapse"><div><p style="margin:var(--mg-s3) 0 0;color:var(--mg-sub)">Допуск по толщине ±0,2 мм. Влажность листа не выше 8 %. Температура сушки 85 °C.</p></div></div>
      </div>` },
  ],
  usage: `<div data-mg="collapsible" data-open>\n  <button class="mg-btn" data-collapsible-trigger>Подробнее <svg class="mg-ic">…</svg></button>\n  <div class="mg-collapse"><div>Содержимое</div></div>\n</div>`,
  api: [['data-open', 'атрибут', 'На корне: изначально раскрыт.'], ['data-collapsible-trigger', 'атрибут', 'Кнопка-переключатель, получает <code>aria-expanded</code>.'], ['mg:toggle', 'событие', '<code>detail.open</code>: блок раскрыт или свёрнут.']],
  a11y: [['aria-expanded', 'Кнопка отражает состояние'], ['inert', 'Свёрнутое содержимое недоступно для Tab и скринридера'], ['prefers-reduced-motion', 'Без анимации, если пользователь отключил движение']],
  tokens: ['--mg-ease'],
});

D.add({
  id: 'hovercard', type: 'component', group: 'Оверлеи', title: 'Карточка при наведении', name: 'HoverCard', cls: '.mg-hovercard', js: 'hovercard', isNew: true,
  desc: 'Подробная карточка, которая появляется при наведении или фокусе: профиль сотрудника, сведения о линии. Мышь можно перевести на саму карточку.',
  examples: [
    { title: 'Профиль сотрудника', layout: 'start', html: `
      <span data-mg="hovercard">
        <a href="#!" data-hovercard-trigger style="color:var(--mg-ink);font-weight:600">Иван Петров</a>
        <div class="mg-hovercard mg-glass-3">
          <div class="mg-row" style="gap:var(--mg-s3);align-items:center"><span class="mg-avatar">ИП</span><div><b>Иван Петров</b><div class="mg-hint">Мастер участка, смена 2</div></div></div>
          <hr class="mg-divider"><p style="margin:0;color:var(--mg-sub);font-size:var(--mg-fs-sm)">Отвечает за линии КЛ-22 и КЛ-23. На связи по внутреннему 214.</p>
        </div>
      </span>` },
  ],
  usage: `<span data-mg="hovercard" data-delay="320">\n  <a href="/people/42" data-hovercard-trigger>Иван Петров</a>\n  <div class="mg-hovercard mg-glass-3" data-side="bottom" data-align="start">…</div>\n</span>`,
  api: [['data-delay="мс"', 'атрибут', 'Задержка перед показом (по умолчанию 320).'], ['data-side / data-align', 'атрибут', 'На карточке: сторона и выравнивание.'], ['data-hovercard-trigger', 'атрибут', 'Элемент-инициатор. Без атрибута берётся первый дочерний.']],
  a11y: [['aria-describedby', 'Триггер связан с карточкой'], ['Фокус', 'Открывается и по фокусу с клавиатуры'], ['Esc', 'Закрывает карточку'], ['Тач', 'На сенсорных экранах по наведению не открывается: важное выносите в основной интерфейс']],
  tokens: ['--mg-glass-3', '--mg-r-lg'],
});

const cmdItem = (v: string, icon: string, t: string, k = '') => `<button class="mg-command__item" type="button" data-value="${v}"${k ? ` data-keywords="${k}"` : ''}>${ic(icon)}<span>${t}</span></button>`;

D.add({
  id: 'command', type: 'component', group: 'Оверлеи', title: 'Палитра команд', name: 'Command', cls: '.mg-command', js: 'command', jsMeta: 'data-mg-open', isNew: true,
  desc: 'Быстрый переход и команды по Ctrl+K: поиск, группы, управление стрелками. Для опытных пользователей, которые не хотят искать пункт в меню.',
  examples: [
    { title: 'Открыть по кнопке или Ctrl+K', layout: 'start', html: `
      <button class="mg-btn" type="button" data-mg-open="#cmd-demo">${ic('search')}Поиск и команды<span class="mg-kbd">Ctrl K</span></button>
      <dialog class="mg-dialog mg-command mg-glass-3" id="cmd-demo" data-mg="command" data-hotkey="mod+k" aria-label="Палитра команд">
        <div class="mg-command__search">${ic('search')}<input placeholder="Что нужно сделать?" autocomplete="off" aria-label="Поиск команд"></div>
        <div class="mg-command__list">
          <div class="mg-command__group">Переход</div>
          ${cmdItem('lines', 'factory', 'Линии', 'цех оборудование')}
          ${cmdItem('orders', 'clipboard', 'Заказы', 'наряды')}
          ${cmdItem('stock', 'layers', 'Склад запчастей')}
          <div class="mg-command__group">Действия</div>
          ${cmdItem('new-order', 'plus', 'Создать заказ')}
          ${cmdItem('repair', 'wrench', 'Заявка на ремонт', 'поломка')}
          ${cmdItem('notify', 'bell', 'Уведомления')}
        </div>
        <div class="mg-command__foot"><span>↑ ↓ выбрать</span><span>Enter запустить</span><span>Esc закрыть</span></div>
      </dialog>` },
  ],
  usage: `<dialog class="mg-dialog mg-command mg-glass-3" id="cmd" data-mg="command" data-hotkey="mod+k">\n  <div class="mg-command__search"><svg class="mg-ic">…</svg><input placeholder="Что нужно сделать?"></div>\n  <div class="mg-command__list">\n    <div class="mg-command__group">Переход</div>\n    <button class="mg-command__item" data-value="lines" data-keywords="цех">…Линии</button>\n  </div>\n</dialog>\n\n<script>\n  cmd.addEventListener('mg:command', (e) => router.push(e.detail.value))\n</script>`,
  api: [['data-hotkey="mod+k"', 'атрибут', 'Глобальное сочетание: <code>mod</code> это Ctrl или ⌘.'], ['data-keywords="…"', 'атрибут', 'На пункте: дополнительные слова для поиска.'], ['data-empty="текст"', 'атрибут', 'Сообщение, если ничего не найдено.'], ['mg:command', 'событие', '<code>detail.value</code>, <code>detail.item</code>: выбрана команда. Палитра закрывается сама.']],
  a11y: [['role="combobox"', 'Поле поиска управляет списком команд'], ['aria-activedescendant', 'Активный пункт указывается без смены фокуса'], ['Dialog', 'Нативный модальный диалог: фокус возвращается на кнопку при закрытии']],
  tokens: ['--mg-glass-3', '--mg-hover', '--mg-r-lg'],
});
