// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Компоненты: Действия и Формы */

  /* ============================ ДЕЙСТВИЯ ============================ */
  D.add({
    id: 'button', type: 'component', group: 'Действия', title: 'Кнопка', name: 'Button', cls: '.mg-btn',
    desc: 'Основное средство действия. Четыре варианта, три размера, состояния загрузки и недоступности. Нажатие даёт мягкий отклик.',
    examples: [
      { title: 'Варианты', html: `
        <button class="mg-btn mg-btn--primary" type="button">Создать заявку</button>
        <button class="mg-btn" type="button">Открыть карточку</button>
        <button class="mg-btn mg-btn--ghost" type="button">Отмена</button>
        <button class="mg-btn mg-btn--danger" type="button">Остановить линию</button>` },
      { title: 'Размеры', desc: 'Высота берётся из токенов плотности, поэтому в режиме «Терминал» все кнопки становятся крупнее.', html: `
        <button class="mg-btn mg-btn--sm" type="button">Маленькая</button>
        <button class="mg-btn" type="button">Обычная</button>
        <button class="mg-btn mg-btn--lg" type="button">Крупная</button>` },
      { title: 'С иконкой', html: `
        <button class="mg-btn mg-btn--primary" type="button">${ic('plus')} Новая заявка</button>
        <button class="mg-btn" type="button">${ic('download')} Экспорт</button>
        <button class="mg-btn" type="button">Далее ${ic('arrow-right')}</button>
        <button class="mg-btn mg-btn--icon" type="button" aria-label="Фильтры">${ic('filter')}</button>
        <button class="mg-btn mg-btn--ghost mg-btn--icon" type="button" aria-label="Ещё">${ic('more')}</button>` },
      { title: 'Состояния', html: `
        <button class="mg-btn mg-btn--primary" type="button" aria-busy="true">Сохранение</button>
        <button class="mg-btn" type="button" disabled>Недоступна</button>
        <button class="mg-btn mg-btn--danger" type="button" disabled>Недоступна</button>` },
      { title: 'Группа и составная кнопка', html: `
        <span class="mg-btn-group" role="group" aria-label="Период">
          <button class="mg-btn" type="button">Смена</button>
          <button class="mg-btn" type="button">Сутки</button>
          <button class="mg-btn" type="button">Неделя</button>
        </span>
        <span class="mg-btn-group" role="group" aria-label="Сохранение">
          <button class="mg-btn mg-btn--primary" type="button">Сохранить</button>
          <button class="mg-btn mg-btn--primary mg-btn--icon" type="button" aria-label="Другие действия">${ic('chevron-down')}</button>
        </span>` },
      { title: 'Ссылка в виде кнопки', html: `
        <a class="mg-btn" href="/components/button">Перейти в реестр ${ic('arrow-right')}</a>
        <a class="mg-link" href="/components/button">Текстовая ссылка</a>` },
    ],
    usage: `<button class="mg-btn mg-btn--primary" type="button">Создать заявку</button>`,
    api: [
      ['.mg-btn--primary', 'класс', 'Главное действие экрана. Одно на область.'],
      ['.mg-btn--ghost', 'класс', 'Второстепенное действие без заливки.'],
      ['.mg-btn--danger', 'класс', 'Необратимые действия: остановка, удаление.'],
      ['.mg-btn--sm / --lg', 'класс', 'Размеры. Обычный — по умолчанию.'],
      ['.mg-btn--icon', 'класс', 'Квадратная кнопка с иконкой. Нужен <code>aria-label</code>.'],
      ['aria-busy="true"', 'атрибут', 'Показывает спиннер, блокирует нажатия.'],
      ['disabled', 'атрибут', 'Недоступное состояние.'],
    ],
    a11y: [['Enter / Space', 'Активирует кнопку'], ['Tab', 'Переход фокуса, кольцо фокуса видно всегда'], ['aria-label', 'Обязателен для кнопок без текста']],
    tokens: ['--mg-h-sm/md/lg', '--mg-pad-x', '--mg-r-md', '--mg-glass-2', '--mg-edge', '--mg-ink', '--mg-ink-inv', '--mg-err-solid'],
  });

  /* ============================ ФОРМЫ ============================ */
  D.add({
    id: 'input', type: 'component', group: 'Формы', title: 'Поле ввода', name: 'Input', cls: '.mg-input',
    desc: 'Текстовое поле с подписью и подсказкой. Вдавленный стиль отделяет поле от стеклянных поверхностей, фокус подсвечивается кольцом.',
    examples: [
      { title: 'Поле с подписью', layout: 'col', html: `
        <div class="mg-field">
          <label class="mg-label" for="in-code">Код оборудования</label>
          <input class="mg-input" id="in-code" value="ПР-114" autocomplete="off">
          <span class="mg-hint">Формат кода: ПР-114</span>
        </div>` },
      { title: 'С иконкой и подсказкой клавиши', layout: 'col', html: `
        <div class="mg-input-wrap">
          ${ic('search')}
          <input class="mg-input" type="search" placeholder="Найти заявку или оборудование" aria-label="Поиск">
          <kbd class="mg-kbd">/</kbd>
        </div>` },
      { title: 'Состояния', layout: 'col', html: `
        <div class="mg-field" data-invalid>
          <label class="mg-label" for="in-err">Номер заявки <span class="mg-req" aria-hidden="true">*</span></label>
          <input class="mg-input" id="in-err" value="ПР-" aria-invalid="true" aria-describedby="in-err-h" required>
          <span class="mg-hint" id="in-err-h">Укажите номер полностью, например ПР-481</span>
        </div>
        <div class="mg-field">
          <label class="mg-label" for="in-ro">Участок</label>
          <input class="mg-input" id="in-ro" value="Липецк, сборка" readonly>
        </div>
        <div class="mg-field">
          <label class="mg-label" for="in-dis">Системное поле</label>
          <input class="mg-input" id="in-dis" value="Заполняется автоматически" disabled>
        </div>` },
      { title: 'Многострочное поле', layout: 'col', html: `
        <div class="mg-field">
          <label class="mg-label" for="in-ta">Описание неисправности</label>
          <textarea class="mg-input" id="in-ta" rows="3" placeholder="Что произошло, на каком узле, когда"></textarea>
        </div>` },
      { title: 'Дата и время', layout: 'col', html: `
        <div class="mg-field">
          <label class="mg-label" for="in-date">Плановая дата</label>
          <input class="mg-input" id="in-date" type="date" value="2026-11-30">
        </div>` },
    ],
    usage: `<div class="mg-field">\n  <label class="mg-label" for="code">Код оборудования</label>\n  <input class="mg-input" id="code">\n  <span class="mg-hint">Подсказка</span>\n</div>`,
    api: [
      ['.mg-field', 'контейнер', 'Группа: подпись, поле, подсказка.'],
      ['.mg-input-wrap', 'контейнер', 'Добавляет иконку слева и клавишу справа.'],
      ['aria-invalid="true"', 'атрибут', 'Красная рамка. Связывайте с подсказкой через <code>aria-describedby</code>.'],
      ['[data-invalid]', 'атрибут .mg-field', 'Окрашивает подсказку в цвет ошибки.'],
      ['readonly / disabled', 'атрибут', 'Только чтение: пунктирная рамка. Недоступно: приглушено.'],
    ],
    a11y: [['label for', 'Каждое поле имеет видимую подпись'], ['aria-describedby', 'Связь с подсказкой и текстом ошибки'], ['Tab', 'Кольцо фокуса 3 px']],
    tokens: ['--mg-field', '--mg-line-strong', '--mg-focus', '--mg-err', '--mg-h-md', '--mg-r-sm'],
  });

  D.add({
    id: 'select', type: 'component', group: 'Формы', title: 'Выбор из списка', name: 'Select / Combobox', cls: '.mg-select', js: 'select', isNew: true,
    desc: 'Выпадающий список поверх нативного <code>&lt;select&gt;</code>: стеклянная панель, клавиатура, поиск. Форма и значение остаются нативными.',
    examples: [
      { title: 'Выбор', layout: 'col', html: `
        <div class="mg-field">
          <label class="mg-label" for="sel-area">Участок</label>
          <select id="sel-area" data-mg="select" data-placeholder="Выберите участок">
            <option value="" disabled selected>Выберите участок</option>
            <option value="asm">Сборка</option>
            <option value="weld">Сварка</option>
            <option value="paint">Покраска</option>
            <option value="pack">Упаковка</option>
            <option value="qa">Контроль качества</option>
          </select>
        </div>` },
      { title: 'Combobox с поиском', desc: 'Атрибут <code>data-searchable</code> добавляет строку поиска. Подходит для длинных справочников оборудования.', layout: 'col', html: `
        <div class="mg-field">
          <label class="mg-label" for="sel-eq">Оборудование</label>
          <select id="sel-eq" data-mg="select" data-searchable data-search-placeholder="Код или название" data-placeholder="Найдите оборудование">
            <option value="" disabled selected>Найдите оборудование</option>
            <option value="1">ПР-114 · Пресс гидравлический</option>
            <option value="2">СВ-207 · Сварочный робот</option>
            <option value="3">КН-031 · Конвейер упаковки</option>
            <option value="4">ПК-052 · Камера покраски</option>
            <option value="5">ТС-118 · Токарный станок</option>
            <option value="6">ФР-076 · Фрезерный центр</option>
            <option value="7">КМ-012 · Координатно-измерительная машина</option>
          </select>
        </div>` },
      { title: 'С ошибкой', layout: 'col', html: `
        <div class="mg-field" data-invalid>
          <label class="mg-label" for="sel-err">Бригада</label>
          <select id="sel-err" data-mg="select" data-placeholder="Выберите бригаду" aria-invalid="true" aria-describedby="sel-err-h">
            <option value="" disabled selected>Выберите бригаду</option>
            <option>Бригада А</option><option>Бригада Б</option><option>Бригада В</option>
          </select>
          <span class="mg-hint" id="sel-err-h">Бригада обязательна для назначения</span>
        </div>` },
    ],
    usage: `<select id="area" data-mg="select" data-placeholder="Выберите участок">\n  <option value="" disabled selected>Выберите участок</option>\n  <option value="asm">Сборка</option>\n</select>\n\n<script>\n  document.querySelector('#area').addEventListener('change', e => console.log(e.target.value));\n</script>`,
    api: [
      ['data-mg="select"', 'атрибут', 'Превращает <code>&lt;select&gt;</code> в стеклянный список.'],
      ['data-searchable', 'атрибут', 'Добавляет поиск по тексту опций.'],
      ['data-placeholder', 'атрибут', 'Текст, когда значение не выбрано.'],
      ['change', 'событие', 'Стандартное событие на исходном <code>&lt;select&gt;</code>.'],
    ],
    a11y: [['Enter / Space / ↓', 'Открывает список'], ['↑ ↓ Home End', 'Перемещение по опциям'], ['Enter', 'Выбирает опцию'], ['Esc', 'Закрывает, фокус возвращается на кнопку'], ['Буквы', 'Быстрый переход по первой букве (без поиска)'], ['role', 'combobox на кнопке, listbox и option в списке']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-field', '--mg-r-md', '--mg-hover', '--mg-press'],
  });

  D.add({
    id: 'checkbox', type: 'component', group: 'Формы', title: 'Чекбокс и радио', name: 'Checkbox / Radio', cls: '.mg-check',
    desc: 'Флажки и переключатели одного из многих. Нативные элементы управления с собственным оформлением: форма, клавиатура и валидация работают как обычно.',
    examples: [
      { title: 'Чекбоксы', layout: 'start', html: `
        <label class="mg-check"><input type="checkbox" checked> Оповестить мастера смены</label>
        <label class="mg-check"><input type="checkbox"> Приложить фото</label>
        <label class="mg-check"><input type="checkbox" disabled> Недоступно</label>` },
      { title: 'Радио-группа', layout: 'col', html: `
        <fieldset style="border:0;padding:0;margin:0;display:grid;gap:4px">
          <legend class="mg-label" style="margin-bottom:6px">Тип работ</legend>
          <label class="mg-check"><input type="radio" name="work" checked> По плану</label>
          <label class="mg-check"><input type="radio" name="work"> Внепланово</label>
          <label class="mg-check"><input type="radio" name="work"> Авария</label>
        </fieldset>` },
    ],
    usage: `<label class="mg-check"><input type="checkbox"> Оповестить мастера</label>\n<label class="mg-check"><input type="radio" name="work"> По плану</label>`,
    api: [
      ['.mg-check', 'контейнер', 'Оборачивает <code>input</code> и подпись. Подпись кликабельна.'],
      ['indeterminate', 'свойство JS', 'Промежуточное состояние, например «выбрана часть строк».'],
      ['aria-invalid="true"', 'атрибут', 'Красная рамка при ошибке валидации.'],
    ],
    a11y: [['Space', 'Переключает чекбокс или выбирает радио'], ['← ↑ → ↓', 'Перемещение внутри радио-группы'], ['fieldset / legend', 'Группируйте связанные переключатели']],
    tokens: ['--mg-field', '--mg-ink', '--mg-ink-inv', '--mg-ease-spring'],
  });

  D.add({
    id: 'switch', type: 'component', group: 'Формы', title: 'Переключатель', name: 'Switch', cls: '.mg-switch',
    desc: 'Мгновенное включение параметра. Движок растягивается под пальцем и возвращается с лёгкой пружиной.',
    examples: [
      { title: 'Переключатели', layout: 'col', html: `
        <label class="mg-check"><input class="mg-switch" type="checkbox" role="switch" checked> Передавать смену автоматически</label>
        <label class="mg-check"><input class="mg-switch" type="checkbox" role="switch"> Звуковой сигнал при аварии</label>
        <label class="mg-check"><input class="mg-switch" type="checkbox" role="switch" disabled> Недоступно</label>` },
    ],
    usage: `<label class="mg-check">\n  <input class="mg-switch" type="checkbox" role="switch" checked>\n  Передавать смену\n</label>`,
    api: [['.mg-switch', 'класс', 'Применяется к <code>input[type=checkbox]</code>.'], ['role="switch"', 'атрибут', 'Обязателен для экранных дикторов.'], ['checked', 'атрибут', 'Включено.']],
    a11y: [['Space', 'Переключает'], ['role="switch"', 'Объявляется как переключатель, а не флажок']],
    tokens: ['--mg-ok-solid', '--mg-field', '--mg-ease-spring'],
  });

  D.add({
    id: 'segmented', type: 'component', group: 'Формы', title: 'Сегментный переключатель', name: 'Segmented control', cls: '.mg-seg',
    desc: 'Выбор одного из 2–4 вариантов в одной строке. Подходит для режимов отображения и периодов.',
    examples: [
      { title: 'Период', html: `
        <div class="mg-seg" role="radiogroup" aria-label="Период">
          <label><input type="radio" name="seg-p" checked><span>Смена</span></label>
          <label><input type="radio" name="seg-p"><span>Сутки</span></label>
          <label><input type="radio" name="seg-p"><span>Неделя</span></label>
        </div>` },
      { title: 'С иконками', html: `
        <div class="mg-seg" role="radiogroup" aria-label="Вид">
          <label><input type="radio" name="seg-v" checked><span>${ic('grid')} Плитки</span></label>
          <label><input type="radio" name="seg-v"><span>${ic('menu')} Список</span></label>
        </div>` },
    ],
    usage: `<div class="mg-seg" role="radiogroup" aria-label="Период">\n  <label><input type="radio" name="p" checked><span>Смена</span></label>\n  <label><input type="radio" name="p"><span>Сутки</span></label>\n</div>`,
    api: [['.mg-seg', 'контейнер', 'Группа радио-кнопок.'], ['input:checked + span', 'состояние', 'Поднятый сегмент.']],
    a11y: [['← →', 'Выбор соседнего варианта'], ['role="radiogroup"', 'Обязательно с <code>aria-label</code>']],
    tokens: ['--mg-raise', '--mg-raise-ink', '--mg-field'],
  });

  D.add({
    id: 'slider', type: 'component', group: 'Формы', title: 'Ползунок', name: 'Slider', cls: '.mg-slider', js: 'slider',
    desc: 'Выбор значения из диапазона, например уставки. Заливка трека обновляется скриптом, значение можно вывести в элемент.',
    examples: [
      { title: 'Уставка', layout: 'col', html: `
        <div class="mg-field">
          <div class="mg-row mg-between"><label class="mg-label" for="sl-1">Уставка температуры</label><output class="mg-mono" id="sl-1-o">65 °C</output></div>
          <input class="mg-slider" id="sl-1" type="range" min="20" max="120" value="65" data-mg="slider" data-output="#sl-1-o" data-unit=" °C">
        </div>` },
    ],
    usage: `<input class="mg-slider" type="range" min="0" max="100" value="50"\n       data-mg="slider" data-output="#value" data-unit="%">\n<output id="value"></output>`,
    api: [['data-mg="slider"', 'атрибут', 'Включает заливку трека.'], ['data-output', 'атрибут', 'Селектор элемента для вывода значения.'], ['data-unit', 'атрибут', 'Суффикс значения.']],
    a11y: [['← →', 'Шаг ±1'], ['PgUp / PgDn', 'Крупный шаг'], ['Home / End', 'Минимум и максимум']],
    tokens: ['--mg-ink', '--mg-line-strong', '--mg-focus'],
  });

  D.add({
    id: 'stepper', type: 'component', group: 'Формы', title: 'Числовой ввод', name: 'Stepper', cls: '.mg-stepper', js: 'stepper',
    desc: 'Поле количества с кнопками − и +. Учитывает <code>min</code>, <code>max</code>, <code>step</code>; стрелки клавиатуры тоже работают.',
    examples: [
      { title: 'Количество', html: `
        <div class="mg-field">
          <label class="mg-label" for="st-1">Количество, шт.</label>
          <div class="mg-stepper" data-mg="stepper">
            <button class="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Уменьшить">${ic('minus')}</button>
            <input class="mg-input" id="st-1" type="number" value="8" min="0" max="999">
            <button class="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Увеличить">${ic('plus')}</button>
          </div>
        </div>` },
    ],
    usage: `<div class="mg-stepper" data-mg="stepper">\n  <button class="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Уменьшить">−</button>\n  <input class="mg-input" type="number" value="8" min="0">\n  <button class="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Увеличить">+</button>\n</div>`,
    api: [['data-step', 'атрибут кнопки', 'Направление и множитель шага.'], ['min / max / step', 'атрибут input', 'Границы и шаг.']],
    a11y: [['↑ ↓', 'Меняют значение'], ['aria-label', 'Для кнопок − и +']],
    tokens: ['--mg-h-md', '--mg-mono'],
  });
