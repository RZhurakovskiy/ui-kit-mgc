// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Компоненты: Данные */

  const ROWS = [
    ['ПР-481', 'Сварочный робот СВ-207', 'Остановка робота', 'Простой', 'err', 74, 'Б. Кузнецов'],
    ['ПР-480', 'Пресс гидравлический ПР-114', 'Падение давления', 'В работе', 'warn', 38, 'А. Орлов'],
    ['ПР-479', 'Конвейер упаковки КН-031', 'Плановое ТО', 'Новая', 'info', 0, 'Не назначен'],
    ['ПР-478', 'Камера покраски ПК-052', 'Замена фильтров', 'Выполнена', 'ok', 22, 'Е. Воронова'],
    ['ПР-477', 'Токарный станок ТС-118', 'Износ резца', 'Выполнена', 'ok', 15, 'Д. Лебедев'],
  ];

  D.add({
    id: 'badge', type: 'component', group: 'Данные', title: 'Статус и бейдж', name: 'Badge / Tag', cls: '.mg-badge',
    desc: 'Компактная метка состояния. Цвет всегда дублируется текстом, поэтому статус понятен и без различения цветов.',
    examples: [
      { title: 'Словарь статусов MES', html: `
        <span class="mg-badge" data-tone="info" data-dot>Новая</span>
        <span class="mg-badge" data-tone="warn" data-dot>В работе</span>
        <span class="mg-badge" data-tone="ok" data-dot>Выполнена</span>
        <span class="mg-badge" data-tone="err" data-dot>Простой</span>
        <span class="mg-badge" data-dot>Плановый ремонт</span>` },
      { title: 'Без индикатора и акцентная', html: `
        <span class="mg-badge">Смена 2</span>
        <span class="mg-badge" data-tone="info">КЛ-22</span>
        <span class="mg-badge" data-solid>Новое</span>` },
      { title: 'Тег с удалением', html: `
        <span class="mg-tag">Сварка <button type="button" aria-label="Убрать тег Сварка">${ic('x')}</button></span>
        <span class="mg-tag">Участок А <button type="button" aria-label="Убрать тег Участок А">${ic('x')}</button></span>` },
    ],
    usage: `<span class="mg-badge" data-tone="ok" data-dot>Выполнена</span>`,
    api: [['data-tone', 'атрибут', '<code>ok</code>, <code>warn</code>, <code>err</code>, <code>info</code>. Без значения — нейтральный.'], ['data-dot', 'атрибут', 'Добавляет цветную точку.'], ['data-solid', 'атрибут', 'Инвертированная акцентная метка.']],
    a11y: [['Текст статуса', 'Не опирайтесь только на цвет'], ['Контраст', 'Текст тонирован в оттенок статуса, ≥ 4.5:1']],
    tokens: ['--mg-ok', '--mg-warn', '--mg-err', '--mg-info', '--mg-sub'],
  });

  D.add({
    id: 'avatar', type: 'component', group: 'Данные', title: 'Аватар', name: 'Avatar', cls: '.mg-avatar',
    desc: 'Инициалы сотрудника. Группа аватаров показывает состав бригады.',
    examples: [
      { title: 'Размеры', html: `
        <span class="mg-avatar mg-avatar--sm" aria-label="Оператор смены">ОП</span>
        <span class="mg-avatar" aria-label="Оператор смены">ОП</span>
        <span class="mg-avatar mg-avatar--lg" aria-label="Оператор смены">ОП</span>` },
      { title: 'Группа', html: `
        <span class="mg-avatars" role="group" aria-label="Бригада Б, 4 человека">
          <span class="mg-avatar">БК</span><span class="mg-avatar">АО</span><span class="mg-avatar">ЕВ</span><span class="mg-avatar">+2</span>
        </span>` },
    ],
    usage: `<span class="mg-avatar" aria-label="Борис Кузнецов">БК</span>`,
    api: [['.mg-avatar--sm / --lg', 'класс', '28 и 48 px.'], ['.mg-avatars', 'контейнер', 'Перекрывающаяся группа.']],
    a11y: [['aria-label', 'Полное имя вместо инициалов']],
    tokens: ['--mg-edge', '--mg-mono'],
  });

  D.add({
    id: 'card', type: 'component', group: 'Данные', title: 'Карточка', name: 'Card', cls: '.mg-card',
    desc: 'Стеклянный контейнер для группы связанных данных. Не вкладывайте карточки друг в друга: для внутренних групп используйте разделители.',
    examples: [
      { title: 'Карточка заявки', layout: 'col', html: `
        <article class="mg-card mg-glass-2">
          <header class="mg-card__head">
            <div><h3 class="mg-card__title">Заявка ПР-481</h3><p class="mg-card__desc">Сварочный робот СВ-207 · участок сборки</p></div>
            <span class="mg-badge" data-tone="err" data-dot>Простой</span>
          </header>
          <p class="mg-sub">Робот остановился на третьей операции. Дежурный наладчик назначен, ожидаемое время восстановления 40 минут.</p>
          <footer class="mg-card__foot">
            <button class="mg-btn mg-btn--ghost" type="button">История</button>
            <button class="mg-btn mg-btn--primary" type="button">Принять в работу</button>
          </footer>
        </article>` },
    ],
    usage: `<article class="mg-card mg-glass-2">\n  <header class="mg-card__head">…</header>\n  …\n  <footer class="mg-card__foot">…</footer>\n</article>`,
    api: [['.mg-glass-1/2/3', 'класс', 'Уровень глубины карточки.'], ['.mg-card__head / __foot', 'блоки', 'Шапка и подвал с действиями.']],
    a11y: [['article / section', 'Выбирайте семантичный тег'], ['h3', 'Заголовок карточки внутри страницы']],
    tokens: ['--mg-glass-2', '--mg-blur-2', '--mg-r-lg', '--mg-shadow-2'],
  });

  D.add({
    id: 'table', type: 'component', group: 'Данные', title: 'Таблица', name: 'Table', cls: '.mg-table', js: 'table', isNew: true,
    desc: 'Таблица данных с сортировкой и выбором строк. Внутри таблицы стекла нет: контраст текста максимальный, цифры моноширинные и выровнены вправо.',
    examples: [
      { title: 'Реестр заявок', layout: 'block', html: `
        <div class="mg-glass-1" style="border-radius:var(--mg-r-lg);overflow:hidden" data-mg="table">
          <div class="mg-table-wrap">
            <table class="mg-table">
              <thead><tr>
                <th class="shrink"><label class="mg-check"><input type="checkbox" data-select-all aria-label="Выбрать все заявки"></label></th>
                <th data-sort="text">Заявка</th><th data-sort="text">Оборудование</th><th data-sort="text">Статус</th>
                <th class="num" data-sort="num">Простой, мин</th><th data-sort="text">Исполнитель</th>
              </tr></thead>
              <tbody>
                ${ROWS.map((r) => `<tr>
                  <td class="shrink"><label class="mg-check"><input type="checkbox" data-select-row aria-label="Выбрать ${r[0]}"></label></td>
                  <td class="mg-mono">${r[0]}</td><td>${r[1]}</td>
                  <td data-v="${r[3]}"><span class="mg-badge" data-tone="${r[4]}" data-dot>${r[3]}</span></td>
                  <td class="num">${r[5]}</td><td>${r[6]}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="mg-row mg-between" style="padding:10px 16px;border-top:1px solid var(--mg-line)">
            <span class="mg-sub" style="font-size:var(--mg-fs-sm)" data-selected-count aria-live="polite"></span>
            <span class="mg-sub" style="font-size:var(--mg-fs-sm)">5 из 48 заявок</span>
          </div>
        </div>` },
      { title: 'Загрузка', desc: 'Пока данные не пришли, показывайте скелетон строки, а не пустую таблицу.', layout: 'block', html: `
        <div class="mg-glass-1" style="border-radius:var(--mg-r-lg);overflow:hidden" aria-busy="true">
          <table class="mg-table" aria-label="Загрузка заявок">
            <tbody>
              ${[0, 1, 2].map(() => '<tr><td style="width:90px"><span class="mg-skeleton" style="width:60px"></span></td><td><span class="mg-skeleton" style="width:70%"></span></td><td style="width:120px"><span class="mg-skeleton" style="width:90px;border-radius:99px"></span></td></tr>').join('')}
            </tbody>
          </table>
        </div>` },
    ],
    usage: `<div data-mg="table">\n  <table class="mg-table">\n    <thead><tr>\n      <th data-sort="text">Заявка</th>\n      <th class="num" data-sort="num">Простой, мин</th>\n    </tr></thead>\n    <tbody>…</tbody>\n  </table>\n</div>`,
    api: [
      ['data-mg="table"', 'атрибут', 'Включает сортировку и выбор строк.'],
      ['th[data-sort="text|num"]', 'атрибут', 'Делает колонку сортируемой. Для сложных ячеек задайте <code>td[data-v]</code>.'],
      ['[data-select-all] / [data-select-row]', 'атрибут', 'Чекбоксы выбора. Строка получает <code>aria-selected</code>.'],
      ['[data-selected-count]', 'атрибут', 'Элемент, куда выводится «Выбрано: N».'],
      ['mg:selection', 'событие', '<code>detail.count</code> — число выбранных строк.'],
      ['.num', 'класс ячейки', 'Выравнивание вправо, моноширинные цифры.'],
    ],
    a11y: [['aria-sort', 'Выставляется на заголовке отсортированной колонки'], ['Tab, Enter', 'Сортировка запускается с клавиатуры'], ['aria-selected', 'Состояние выбранной строки']],
    tokens: ['--mg-line', '--mg-hover', '--mg-focus', '--mg-mono'],
  });

  D.add({
    id: 'kpi', type: 'component', group: 'Данные', title: 'Показатель', name: 'KPI', cls: '.mg-kpi',
    desc: 'Значение с подписью и динамикой. Тон дельты показывает, хорошо ли изменение для производства, а не просто рост или падение.',
    examples: [
      { title: 'Показатели смены', html: `
        <div class="mg-card mg-glass-2" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:var(--mg-s6) var(--mg-s8);padding:var(--mg-s6);width:100%">
          <div class="mg-kpi"><span class="mg-kpi__label">OEE участка</span><span class="mg-kpi__value">87,4<small>%</small></span><span class="mg-kpi__delta" data-tone="ok">${ic('arrow-up')} 2,1 п.п.</span></div>
          <div class="mg-kpi"><span class="mg-kpi__label">Выпуск</span><span class="mg-kpi__value">1 240<small>шт.</small></span><span class="mg-kpi__delta">План 1 800</span></div>
          <div class="mg-kpi"><span class="mg-kpi__label">Простои</span><span class="mg-kpi__value">46<small>мин</small></span><span class="mg-kpi__delta" data-tone="err">${ic('arrow-up')} 12 мин</span></div>
          <div class="mg-kpi"><span class="mg-kpi__label">Брак</span><span class="mg-kpi__value">0,8<small>%</small></span><span class="mg-kpi__delta" data-tone="ok">${ic('arrow-down')} 0,3 п.п.</span></div>
        </div>` },
    ],
    usage: `<div class="mg-kpi">\n  <span class="mg-kpi__label">OEE участка</span>\n  <span class="mg-kpi__value">87,4<small>%</small></span>\n  <span class="mg-kpi__delta" data-tone="ok">▲ 2,1 п.п.</span>\n</div>`,
    api: [['.mg-kpi__delta[data-tone]', 'атрибут', '<code>ok</code>, <code>warn</code>, <code>err</code> — оценка изменения.'], ['small в значении', 'элемент', 'Единица измерения.']],
    a11y: [['Текст дельты', 'Указывайте направление словом или иконкой, не только цветом']],
    tokens: ['--mg-fs-2xl', '--mg-ok', '--mg-err', '--mg-warn'],
  });

  D.add({
    id: 'progress', type: 'component', group: 'Обратная связь', title: 'Индикатор выполнения', name: 'Progress', cls: '.mg-progress',
    desc: 'Линейная шкала: выполнение плана, заполненность склада. Для ожидания неизвестной длины есть неопределённый режим.',
    examples: [
      { title: 'Значения и тона', layout: 'col', html: `
        <div class="mg-stack" style="gap:6px"><div class="mg-row mg-between" style="font-size:var(--mg-fs-sm)"><span>План смены</span><span class="mg-mono">68%</span></div><div class="mg-progress" style="--v:68%" role="progressbar" aria-label="План смены" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="mg-stack" style="gap:6px"><div class="mg-row mg-between" style="font-size:var(--mg-fs-sm)"><span>Склад заготовок</span><span class="mg-mono">91%</span></div><div class="mg-progress" data-tone="warn" style="--v:91%" role="progressbar" aria-label="Склад заготовок" aria-valuenow="91" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
        <div class="mg-stack" style="gap:6px"><div class="mg-row mg-between" style="font-size:var(--mg-fs-sm)"><span>Контроль качества</span><span class="mg-mono">100%</span></div><div class="mg-progress" data-tone="ok" style="--v:100%" role="progressbar" aria-label="Контроль качества" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>` },
      { title: 'Неопределённый', layout: 'col', html: `<div class="mg-progress" data-indeterminate role="progressbar" aria-label="Загрузка данных"><i></i></div>` },
    ],
    usage: `<div class="mg-progress" style="--v:68%" role="progressbar"\n     aria-valuenow="68" aria-valuemin="0" aria-valuemax="100"><i></i></div>`,
    api: [['--v', 'CSS-переменная', 'Заполнение, например <code>68%</code>.'], ['data-tone', 'атрибут', '<code>ok</code>, <code>warn</code>, <code>err</code>.'], ['data-indeterminate', 'атрибут', 'Бегущая полоса.']],
    a11y: [['role="progressbar"', 'С aria-valuenow, -min, -max'], ['aria-label', 'Что именно измеряется']],
    tokens: ['--mg-ink', '--mg-ok-solid', '--mg-warn', '--mg-err-solid'],
  });

  D.add({
    id: 'skeleton', type: 'component', group: 'Обратная связь', title: 'Скелетон', name: 'Skeleton', cls: '.mg-skeleton',
    desc: 'Заглушка контента на время загрузки. Повторяет форму будущего блока, чтобы страница не прыгала.',
    examples: [
      { title: 'Карточка в загрузке', layout: 'col', html: `
        <div class="mg-card mg-glass-2" aria-busy="true" aria-label="Загрузка карточки">
          <div class="mg-row" style="flex-wrap:nowrap;gap:12px;margin-bottom:var(--mg-s4)"><span class="mg-skeleton" style="width:44px;height:44px;border-radius:50%"></span><div class="mg-grow mg-stack" style="gap:8px"><span class="mg-skeleton" style="width:55%"></span><span class="mg-skeleton" style="width:35%"></span></div></div>
          <div class="mg-stack" style="gap:8px"><span class="mg-skeleton"></span><span class="mg-skeleton"></span><span class="mg-skeleton" style="width:70%"></span></div>
        </div>` },
    ],
    usage: `<span class="mg-skeleton" style="width:60%"></span>`,
    api: [['.mg-skeleton', 'класс', 'Блок-заглушка. Размеры задаются стилями.']],
    a11y: [['aria-busy="true"', 'На контейнере в загрузке'], ['prefers-reduced-motion', 'Мерцание отключается']],
    tokens: ['--mg-hover', '--mg-press'],
  });

  D.add({
    id: 'timeline', type: 'component', group: 'Данные', title: 'Хронология', name: 'Timeline', cls: '.mg-timeline',
    desc: 'Последовательность событий: ход заявки, этапы операции. Цвет точки показывает характер события.',
    examples: [
      { title: 'Ход заявки ПР-481', layout: 'col', html: `
        <ol class="mg-timeline">
          <li data-tone="err"><div class="mg-timeline__title">Остановка сварочного робота</div><div class="mg-timeline__meta">14:02 · система мониторинга</div></li>
          <li data-tone="info"><div class="mg-timeline__title">Заявка создана и назначена бригаде Б</div><div class="mg-timeline__meta">14:05 · Б. Кузнецов</div></li>
          <li data-tone="warn"><div class="mg-timeline__title">Наладчик на месте, идёт диагностика</div><div class="mg-timeline__meta">14:11 · А. Орлов</div></li>
          <li><div class="mg-timeline__title">Ожидается замена привода</div><div class="mg-timeline__meta">Прогноз 14:50</div></li>
        </ol>` },
    ],
    usage: `<ol class="mg-timeline">\n  <li data-tone="ok">\n    <div class="mg-timeline__title">Заявка выполнена</div>\n    <div class="mg-timeline__meta">14:50 · А. Орлов</div>\n  </li>\n</ol>`,
    api: [['li[data-tone]', 'атрибут', '<code>ok</code>, <code>warn</code>, <code>err</code>, <code>info</code>.'], ['__title / __meta', 'элементы', 'Событие и подпись.']],
    a11y: [['ol', 'Упорядоченный список передаёт хронологию']],
    tokens: ['--mg-ok-solid', '--mg-warn', '--mg-err-solid', '--mg-info'],
  });

  D.add({
    id: 'empty', type: 'component', group: 'Обратная связь', title: 'Пустое состояние', name: 'Empty state', cls: '.mg-empty',
    desc: 'Что показать, когда данных нет. Объясняет причину и предлагает следующий шаг.',
    examples: [
      { title: 'Нет заявок', layout: 'col', html: `
        <div class="mg-empty mg-glass-1" style="border-radius:var(--mg-r-lg)">
          <div class="mg-empty__icon">${ic('inbox')}</div>
          <div class="mg-empty__title">Заявок по фильтру нет</div>
          <p class="mg-empty__desc">Смените участок или период, либо сбросьте фильтры.</p>
          <div class="mg-row" style="margin-top:var(--mg-s3);justify-content:center"><button class="mg-btn" type="button">Сбросить фильтры</button><button class="mg-btn mg-btn--primary" type="button">${ic('plus')} Создать заявку</button></div>
        </div>` },
    ],
    usage: `<div class="mg-empty">\n  <div class="mg-empty__icon">…</div>\n  <div class="mg-empty__title">Заявок нет</div>\n  <p class="mg-empty__desc">Описание и что делать дальше.</p>\n</div>`,
    api: [['.mg-empty__icon / __title / __desc', 'элементы', 'Иконка, заголовок, пояснение.']],
    a11y: [['Заголовок', 'Называет причину, а не только факт']],
    tokens: ['--mg-glass-2', '--mg-r-lg'],
  });

  D.add({
    id: 'kbd', type: 'component', group: 'Данные', title: 'Клавиша', name: 'Kbd', cls: '.mg-kbd',
    desc: 'Подсказка горячей клавиши в меню, поиске и подсказках.',
    examples: [
      { title: 'Сочетания', html: `
        <span class="mg-row" style="gap:6px"><kbd class="mg-kbd">Ctrl</kbd>+<kbd class="mg-kbd">K</kbd></span>
        <span class="mg-row" style="gap:6px"><kbd class="mg-kbd">Esc</kbd></span>
        <span class="mg-row" style="gap:6px"><kbd class="mg-kbd">F2</kbd></span>` },
    ],
    usage: `<kbd class="mg-kbd">Ctrl</kbd>+<kbd class="mg-kbd">K</kbd>`,
    api: [['.mg-kbd', 'класс', 'Применяется к <code>&lt;kbd&gt;</code>.']],
    a11y: [['kbd', 'Семантичный элемент для клавиш']],
    tokens: ['--mg-line-strong', '--mg-mono'],
  });
