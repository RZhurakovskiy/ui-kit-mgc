// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Компоненты: Навигация, Оверлеи, Обратная связь */

  /* ============================ НАВИГАЦИЯ ============================ */
  D.add({
    id: 'tabs', type: 'component', group: 'Навигация', title: 'Вкладки', name: 'Tabs', cls: '.mg-tabs', js: 'tabs',
    desc: 'Переключение между панелями одного экрана. Подсветка плавно перетекает между вкладками и подстраивается под ширину.',
    examples: [
      { title: 'Сегментные вкладки', layout: 'block', html: `
        <div data-mg="tabs" style="width:100%;max-width:520px;margin-inline:auto">
          <div class="mg-tabs" role="tablist" aria-label="Оборудование">
            <button role="tab" aria-controls="tb-1" aria-selected="true">Состояние</button>
            <button role="tab" aria-controls="tb-2">Обслуживание</button>
            <button role="tab" aria-controls="tb-3">История</button>
          </div>
          <div style="margin-top:var(--mg-s5)">
            <div id="tb-1"><p class="mg-sub">Пресс готов к работе. Давление в норме, температура масла 48 °C.</p></div>
            <div id="tb-2" hidden><p class="mg-sub">Следующий осмотр назначен на 28 ноября, ответственный А. Орлов.</p></div>
            <div id="tb-3" hidden><p class="mg-sub">За месяц зафиксировано 3 остановки, суммарный простой 74 минуты.</p></div>
          </div>
        </div>` },
      { title: 'Линейные вкладки', desc: 'Для вкладок страницы и широких экранов. Индикатор — линия под активной вкладкой.', layout: 'block', html: `
        <div data-mg="tabs" style="width:100%;max-width:520px;margin-inline:auto">
          <div class="mg-tabs" data-variant="line" role="tablist" aria-label="Раздел">
            <button role="tab" aria-controls="tl-1" aria-selected="true">Сводка</button>
            <button role="tab" aria-controls="tl-2">Заявки <span class="mg-badge" style="height:20px;padding:0 7px">12</span></button>
            <button role="tab" aria-controls="tl-3">Отчёты</button>
          </div>
          <div style="margin-top:var(--mg-s5)">
            <div id="tl-1"><p class="mg-sub">Показатели смены обновляются каждую минуту.</p></div>
            <div id="tl-2" hidden><p class="mg-sub">Открытых заявок: 12, из них аварийных 2.</p></div>
            <div id="tl-3" hidden><p class="mg-sub">Отчёты доступны за последние 90 дней.</p></div>
          </div>
        </div>` },
    ],
    usage: `<div data-mg="tabs">\n  <div class="mg-tabs" role="tablist" aria-label="Раздел">\n    <button role="tab" aria-controls="p1" aria-selected="true">Состояние</button>\n    <button role="tab" aria-controls="p2">История</button>\n  </div>\n  <div id="p1">…</div>\n  <div id="p2" hidden>…</div>\n</div>`,
    api: [['data-mg="tabs"', 'атрибут', 'На контейнере со списком вкладок и панелями.'], ['data-variant="line"', 'атрибут', 'Линейный вид.'], ['aria-controls', 'атрибут', 'Связывает вкладку с панелью по id.'], ['mg:change', 'событие', '<code>detail.index</code> — номер выбранной вкладки.']],
    a11y: [['← →', 'Переход между вкладками'], ['Home / End', 'Первая и последняя вкладка'], ['Tab', 'Фокус на выбранной вкладке, затем на панели'], ['role', 'tablist, tab, tabpanel и aria-selected расставляются автоматически']],
    tokens: ['--mg-raise', '--mg-raise-ink', '--mg-field', '--mg-ease'],
  });

  D.add({
    id: 'breadcrumb', type: 'component', group: 'Навигация', title: 'Хлебные крошки', name: 'Breadcrumb', cls: '.mg-crumbs',
    desc: 'Путь до текущей страницы. Последний элемент не является ссылкой.',
    examples: [
      { title: 'Путь', html: `
        <nav aria-label="Хлебные крошки"><ol class="mg-crumbs">
          <li><a href="/components/breadcrumb">Контур</a></li>
          <li><a href="/components/breadcrumb">Реестр заявок</a></li>
          <li><span aria-current="page">ПР-481</span></li>
        </ol></nav>` },
    ],
    usage: `<nav aria-label="Хлебные крошки"><ol class="mg-crumbs">\n  <li><a href="/">Контур</a></li>\n  <li><span aria-current="page">ПР-481</span></li>\n</ol></nav>`,
    api: [['[aria-current="page"]', 'атрибут', 'Текущая страница.']],
    a11y: [['nav aria-label', 'Объявляет навигационную область'], ['aria-current', 'Текущая страница']],
    tokens: ['--mg-sub', '--mg-faint'],
  });

  D.add({
    id: 'pagination', type: 'component', group: 'Навигация', title: 'Пагинация', name: 'Pagination', cls: '.mg-pager',
    desc: 'Переход между страницами списка. Текущая страница инвертирована.',
    examples: [
      { title: 'Страницы', html: `
        <nav class="mg-pager" aria-label="Страницы реестра">
          <button class="mg-btn mg-btn--icon mg-btn--sm" type="button" aria-label="Предыдущая" disabled>${ic('chevron-left')}</button>
          <button class="mg-btn mg-btn--sm" type="button" aria-current="page">1</button>
          <button class="mg-btn mg-btn--sm mg-btn--ghost" type="button">2</button>
          <button class="mg-btn mg-btn--sm mg-btn--ghost" type="button">3</button>
          <span class="mg-pager__gap" aria-hidden="true">…</span>
          <button class="mg-btn mg-btn--sm mg-btn--ghost" type="button">12</button>
          <button class="mg-btn mg-btn--icon mg-btn--sm" type="button" aria-label="Следующая">${ic('chevron-right')}</button>
        </nav>` },
    ],
    usage: `<nav class="mg-pager" aria-label="Страницы">\n  <button class="mg-btn mg-btn--sm" aria-current="page">1</button>\n  <button class="mg-btn mg-btn--sm mg-btn--ghost">2</button>\n</nav>`,
    api: [['aria-current="page"', 'атрибут', 'Текущая страница.']],
    a11y: [['nav aria-label', 'Название списка страниц'], ['aria-label', 'У кнопок «назад» и «вперёд»']],
    tokens: ['--mg-h-sm', '--mg-ink', '--mg-ink-inv'],
  });

  D.add({
    id: 'menu', type: 'component', group: 'Навигация', title: 'Меню действий', name: 'Menu / Dropdown', cls: '.mg-menu', js: 'menu', isNew: true,
    desc: 'Выпадающий список команд. Открывается в top layer, поэтому не обрезается контейнерами. Поддерживает пункты-флажки и выбор одного из группы.',
    examples: [
      { title: 'Действия над заявкой', layout: 'start', html: `
        <div data-mg="menu">
          <button class="mg-btn" type="button" data-menu-trigger aria-haspopup="menu">Действия ${ic('chevron-down')}</button>
          <div class="mg-menu mg-glass-3" popover>
            <button class="mg-menu-item" role="menuitem">${ic('edit')} Редактировать <kbd class="mg-kbd">E</kbd></button>
            <button class="mg-menu-item" role="menuitem">${ic('copy')} Дублировать</button>
            <button class="mg-menu-item" role="menuitem">${ic('download')} Экспорт в PDF</button>
            <div class="mg-menu-sep" role="separator"></div>
            <button class="mg-menu-item" role="menuitem" aria-disabled="true">${ic('lock')} Заблокировать</button>
            <button class="mg-menu-item" role="menuitem" data-tone="danger">${ic('trash')} Удалить <kbd class="mg-kbd">Del</kbd></button>
          </div>
        </div>` },
      { title: 'Флажки и выбор из группы', layout: 'start', html: `
        <div data-mg="menu">
          <button class="mg-btn" type="button" data-menu-trigger aria-haspopup="menu">${ic('sliders')} Вид</button>
          <div class="mg-menu mg-glass-3" popover>
            <div class="mg-menu-label">Колонки</div>
            <button class="mg-menu-item" role="menuitemcheckbox" aria-checked="true">Исполнитель</button>
            <button class="mg-menu-item" role="menuitemcheckbox" aria-checked="true">Простой</button>
            <button class="mg-menu-item" role="menuitemcheckbox" aria-checked="false">Создана</button>
            <div class="mg-menu-sep" role="separator"></div>
            <div class="mg-menu-label">Плотность</div>
            <button class="mg-menu-item" role="menuitemradio" data-group="d" aria-checked="true">Обычная</button>
            <button class="mg-menu-item" role="menuitemradio" data-group="d" aria-checked="false">Компактная</button>
          </div>
        </div>` },
    ],
    usage: `<div data-mg="menu">\n  <button class="mg-btn" data-menu-trigger>Действия</button>\n  <div class="mg-menu mg-glass-3" popover>\n    <button class="mg-menu-item" role="menuitem" data-value="edit">Редактировать</button>\n  </div>\n</div>\n\n<script>\n  document.addEventListener('mg:select', e => console.log(e.detail.value));\n</script>`,
    api: [['data-mg="menu"', 'атрибут', 'Контейнер триггера и панели.'], ['data-menu-trigger', 'атрибут', 'Кнопка, открывающая меню.'], ['data-align="end"', 'атрибут панели', 'Выравнивание по правому краю триггера.'], ['role="menuitem | menuitemcheckbox | menuitemradio"', 'атрибут', 'Тип пункта. Радио объединяются через <code>data-group</code>.'], ['data-tone="danger"', 'атрибут пункта', 'Опасное действие.'], ['mg:select', 'событие', '<code>detail.value</code>, <code>detail.item</code>.']],
    a11y: [['Enter / Space / ↓', 'Открывает меню, фокус на первом пункте'], ['↑ ↓ Home End', 'Перемещение по пунктам'], ['Esc', 'Закрывает, фокус возвращается на триггер'], ['Tab', 'Закрывает меню']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-hover', '--mg-press', '--mg-err'],
  });

  D.add({
    id: 'accordion', type: 'component', group: 'Навигация', title: 'Аккордеон', name: 'Accordion', cls: '.mg-acc', js: 'accordion',
    desc: 'Раскрывающиеся секции. Высота анимируется без скачков, закрытое содержимое недоступно для фокуса.',
    examples: [
      { title: 'Инструкции смены', layout: 'block', html: `
        <div class="mg-acc mg-glass-1" data-mg="accordion" data-single style="max-width:560px;margin-inline:auto">
          <div class="mg-acc__item">
            <button class="mg-acc__trigger" type="button" aria-expanded="true">Приём смены ${ic('chevron-down')}</button>
            <div class="mg-acc__panel"><div><div>Проверьте открытые заявки и назначение бригад. Зафиксируйте состояние оборудования в журнале.</div></div></div>
          </div>
          <div class="mg-acc__item">
            <button class="mg-acc__trigger" type="button" aria-expanded="false">Передача задания ${ic('chevron-down')}</button>
            <div class="mg-acc__panel"><div><div>Сверьте объём выпуска, назначьте исполнителя и подтвердите передачу мастеру.</div></div></div>
          </div>
          <div class="mg-acc__item">
            <button class="mg-acc__trigger" type="button" aria-expanded="false">Действия при аварии ${ic('chevron-down')}</button>
            <div class="mg-acc__panel"><div><div>Остановите линию, нажмите «Авария» в терминале и дождитесь дежурного наладчика.</div></div></div>
          </div>
        </div>` },
    ],
    usage: `<div class="mg-acc" data-mg="accordion" data-single>\n  <div class="mg-acc__item">\n    <button class="mg-acc__trigger" aria-expanded="true">Заголовок</button>\n    <div class="mg-acc__panel"><div><div>Содержимое</div></div></div>\n  </div>\n</div>`,
    api: [['data-single', 'атрибут', 'Одновременно открыта только одна секция.'], ['aria-expanded', 'атрибут кнопки', 'Начальное состояние секции.']],
    a11y: [['Enter / Space', 'Раскрывает секцию'], ['aria-expanded / aria-controls', 'Связь кнопки и панели, расставляется автоматически'], ['inert', 'Закрытая панель не получает фокус']],
    tokens: ['--mg-t-slow', '--mg-ease', '--mg-hover'],
  });

  /* ============================ ОВЕРЛЕИ ============================ */
  D.add({
    id: 'dialog', type: 'component', group: 'Оверлеи', title: 'Диалог', name: 'Dialog', cls: '.mg-dialog', js: true, jsMeta: 'data-mg-open', isNew: true,
    desc: 'Модальное окно на нативном <code>&lt;dialog&gt;</code>: фокус удерживается внутри, фон размывается, Esc закрывает. Используйте только для действий, требующих внимания.',
    examples: [
      { title: 'Подтверждение', layout: 'start', html: `
        <button class="mg-btn mg-btn--danger" type="button" data-mg-open="#dlg-stop">Остановить линию</button>
        <dialog class="mg-dialog mg-glass-3" id="dlg-stop" data-size="sm" aria-labelledby="dlg-stop-t">
          <div class="mg-dialog__head">
            <h2 class="mg-dialog__title" id="dlg-stop-t">Остановить линию КЛ-22?</h2>
            <p class="mg-dialog__desc">Производство будет остановлено, дежурный наладчик получит уведомление. Действие нельзя отменить из терминала.</p>
          </div>
          <div class="mg-dialog__foot">
            <button class="mg-btn" type="button" data-mg-close>Отмена</button>
            <button class="mg-btn mg-btn--danger" type="button" data-mg-close data-mg-toast='{"title":"Линия КЛ-22 остановлена","description":"Наладчик уведомлён","tone":"err"}'>Остановить</button>
          </div>
        </dialog>` },
      { title: 'Форма в диалоге', layout: 'start', html: `
        <button class="mg-btn mg-btn--primary" type="button" data-mg-open="#dlg-new">${ic('plus')} Новая заявка</button>
        <dialog class="mg-dialog mg-glass-3" id="dlg-new" aria-labelledby="dlg-new-t">
          <div class="mg-dialog__head">
            <h2 class="mg-dialog__title" id="dlg-new-t">Новая заявка на ремонт</h2>
            <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm mg-dialog__x" type="button" data-mg-close aria-label="Закрыть">${ic('x')}</button>
          </div>
          <form class="mg-dialog__body mg-stack" method="dialog" id="dlg-new-f" style="gap:var(--mg-s4)">
            <div class="mg-field"><label class="mg-label" for="dn-eq">Оборудование</label><input class="mg-input" id="dn-eq" value="ПР-114"></div>
            <div class="mg-field"><label class="mg-label" for="dn-ds">Описание</label><textarea class="mg-input" id="dn-ds" rows="3" placeholder="Что случилось"></textarea></div>
          </form>
          <div class="mg-dialog__foot">
            <button class="mg-btn" type="button" data-mg-close>Отмена</button>
            <button class="mg-btn mg-btn--primary" type="submit" form="dlg-new-f" data-mg-toast='{"title":"Заявка ПР-482 создана","tone":"ok"}'>Создать</button>
          </div>
        </dialog>` },
    ],
    usage: `<button class="mg-btn" data-mg-open="#my-dialog">Открыть</button>\n\n<dialog class="mg-dialog mg-glass-3" id="my-dialog" aria-labelledby="t">\n  <div class="mg-dialog__head"><h2 class="mg-dialog__title" id="t">Заголовок</h2></div>\n  <div class="mg-dialog__body">…</div>\n  <div class="mg-dialog__foot"><button class="mg-btn" data-mg-close>Закрыть</button></div>\n</dialog>`,
    api: [['data-mg-open="#id"', 'атрибут', 'На любой кнопке: открывает диалог.'], ['data-mg-close', 'атрибут', 'Закрывает ближайший диалог.'], ['data-size="sm | lg"', 'атрибут', 'Ширина: 380, 480 (по умолчанию), 720 px.'], ['data-static', 'атрибут', 'Клик по фону не закрывает диалог.'], ['MG.dialog.open(el)', 'метод', 'Открыть из скрипта. Закрыть: <code>MG.dialog.close(el)</code>.']],
    a11y: [['Esc', 'Закрывает диалог'], ['Tab', 'Фокус циклически остаётся внутри'], ['aria-labelledby', 'Заголовок диалога обязателен'], ['Фокус', 'Возвращается на кнопку, открывшую диалог']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-scrim', '--mg-r-xl', '--mg-shadow-3'],
  });

  D.add({
    id: 'sheet', type: 'component', group: 'Оверлеи', title: 'Боковая панель', name: 'Sheet / Drawer', cls: '.mg-dialog[data-side]', js: true, jsMeta: 'data-mg-open',
    desc: 'Тот же диалог, прижатый к краю экрана. Подходит для карточки записи рядом со списком и для мобильных действий снизу.',
    examples: [
      { title: 'Карточка справа', layout: 'start', html: `
        <button class="mg-btn" type="button" data-mg-open="#sh-right">Открыть заявку ПР-481</button>
        <dialog class="mg-dialog mg-glass-3" id="sh-right" data-side="right" aria-labelledby="sh-right-t">
          <div class="mg-dialog__head">
            <h2 class="mg-dialog__title" id="sh-right-t">ПР-481</h2>
            <p class="mg-dialog__desc">Сварочный робот СВ-207 · участок сборки</p>
            <button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm mg-dialog__x" type="button" data-mg-close aria-label="Закрыть">${ic('x')}</button>
          </div>
          <div class="mg-dialog__body mg-stack" style="gap:var(--mg-s5)">
            <div class="mg-row"><span class="mg-badge" data-tone="err" data-dot>Простой</span><span class="mg-badge">Бригада Б</span></div>
            <ol class="mg-timeline">
              <li data-tone="err"><div class="mg-timeline__title">Остановка робота</div><div class="mg-timeline__meta">14:02</div></li>
              <li data-tone="info"><div class="mg-timeline__title">Назначена бригаде Б</div><div class="mg-timeline__meta">14:05</div></li>
              <li data-tone="warn"><div class="mg-timeline__title">Диагностика</div><div class="mg-timeline__meta">14:11</div></li>
            </ol>
          </div>
          <div class="mg-dialog__foot"><button class="mg-btn" type="button" data-mg-close>Закрыть</button><button class="mg-btn mg-btn--primary" type="button" data-mg-close>Принять в работу</button></div>
        </dialog>` },
      { title: 'Нижняя панель', layout: 'start', html: `
        <button class="mg-btn" type="button" data-mg-open="#sh-bottom">Действия оператора</button>
        <dialog class="mg-dialog mg-glass-3" id="sh-bottom" data-side="bottom" aria-labelledby="sh-bottom-t">
          <div class="mg-dialog__head"><h2 class="mg-dialog__title" id="sh-bottom-t">Что произошло?</h2></div>
          <div class="mg-dialog__body" style="display:grid;gap:var(--mg-s3);grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
            <button class="mg-btn mg-btn--lg" type="button" data-mg-close>${ic('wrench')} Поломка</button>
            <button class="mg-btn mg-btn--lg" type="button" data-mg-close>${ic('clipboard')} Нет материала</button>
            <button class="mg-btn mg-btn--lg" type="button" data-mg-close>${ic('clock')} Перерыв</button>
            <button class="mg-btn mg-btn--lg" type="button" data-mg-close>${ic('gauge')} Наладка</button>
          </div>
        </dialog>` },
    ],
    usage: `<dialog class="mg-dialog mg-glass-3" id="panel" data-side="right"> … </dialog>\n<!-- data-side: right | left | bottom -->`,
    api: [['data-side', 'атрибут', '<code>right</code>, <code>left</code>, <code>bottom</code>.']],
    a11y: [['Те же правила, что у диалога', 'Esc, удержание фокуса, возврат фокуса']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-ease'],
  });

  D.add({
    id: 'popover', type: 'component', group: 'Оверлеи', title: 'Поповер', name: 'Popover', cls: '.mg-popover', js: 'popover', isNew: true,
    desc: 'Небольшая панель рядом с триггером: пояснение, быстрые параметры. Закрывается по клику вне и по Esc.',
    examples: [
      { title: 'Пояснение', layout: 'start', html: `
        <div data-mg="popover">
          <button class="mg-btn" type="button" data-popover-trigger>Что такое OEE? ${ic('info')}</button>
          <div class="mg-popover mg-glass-3" popover>
            <div class="mg-popover__title">Общая эффективность оборудования</div>
            <p class="mg-popover__text">Произведение доступности, производительности и качества. Показывает долю времени, когда оборудование делает годную продукцию на полной скорости.</p>
          </div>
        </div>` },
      { title: 'Быстрые параметры', layout: 'start', html: `
        <div data-mg="popover">
          <button class="mg-btn" type="button" data-popover-trigger>${ic('sliders')} Параметры</button>
          <div class="mg-popover mg-glass-3" popover>
            <div class="mg-stack" style="gap:var(--mg-s3)">
              <label class="mg-check"><input class="mg-switch" type="checkbox" role="switch" checked> Автообновление</label>
              <label class="mg-check"><input class="mg-switch" type="checkbox" role="switch"> Только аварийные</label>
              <button class="mg-btn mg-btn--sm mg-btn--primary" type="button" data-mg-close>Готово</button>
            </div>
          </div>
        </div>` },
    ],
    usage: `<div data-mg="popover">\n  <button class="mg-btn" data-popover-trigger>Открыть</button>\n  <div class="mg-popover mg-glass-3" popover>…</div>\n</div>`,
    api: [['data-mg="popover"', 'атрибут', 'Контейнер триггера и панели.'], ['data-side / data-align', 'атрибут панели', '<code>bottom | top</code>, <code>start | center | end</code>.'], ['data-mg-close', 'атрибут', 'Закрывает поповер из внутренней кнопки.']],
    a11y: [['Esc', 'Закрывает'], ['Клик вне панели', 'Закрывает (light dismiss)'], ['aria-expanded / aria-controls', 'Расставляются автоматически']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-r-md'],
  });

  D.add({
    id: 'tooltip', type: 'component', group: 'Оверлеи', title: 'Подсказка', name: 'Tooltip', cls: '[data-tip]',
    desc: 'Короткая подпись при наведении или фокусе. Один глобальный элемент на страницу, задержка 380 мс. Для касаний подсказка не показывается.',
    js: true, jsMeta: 'data-tip',
    examples: [
      { title: 'Подсказки', html: `
        <button class="mg-btn mg-btn--icon" type="button" data-tip="Экспорт в Excel" aria-label="Экспорт в Excel">${ic('download')}</button>
        <button class="mg-btn mg-btn--icon" type="button" data-tip="Фильтры" aria-label="Фильтры">${ic('filter')}</button>
        <button class="mg-btn" type="button" data-tip="Нажмите Ctrl+K для поиска" data-tip-side="bottom">Снизу</button>` },
    ],
    usage: `<button class="mg-btn mg-btn--icon" data-tip="Экспорт" aria-label="Экспорт">…</button>`,
    api: [['data-tip', 'атрибут', 'Текст подсказки.'], ['data-tip-side', 'атрибут', '<code>top</code> (по умолчанию), <code>bottom</code>, <code>left</code>, <code>right</code>.']],
    a11y: [['Фокус с клавиатуры', 'Показывает подсказку'], ['Esc', 'Скрывает'], ['aria-describedby', 'Ставится на время показа'], ['Важно', 'Не прячьте в подсказку то, без чего нельзя работать. У иконок обязателен aria-label']],
    tokens: ['--mg-ink', '--mg-ink-inv'],
  });

  /* ============================ ОБРАТНАЯ СВЯЗЬ ============================ */
  D.add({
    id: 'toast', type: 'component', group: 'Обратная связь', title: 'Уведомление', name: 'Toast', cls: '.mg-toast', js: true, jsMeta: 'MG.toast()', isNew: true,
    desc: 'Короткое сообщение о результате действия. Всплывает в правом нижнем углу, исчезает само, пауза при наведении.',
    examples: [
      { title: 'Тона', html: `
        <button class="mg-btn" type="button" data-mg-toast='{"title":"Заявка ПР-482 создана","description":"Назначена бригаде Б","tone":"ok"}'>Успех</button>
        <button class="mg-btn" type="button" data-mg-toast='{"title":"Давление ниже нормы","description":"Пресс ПР-114, 142 бар","tone":"warn"}'>Внимание</button>
        <button class="mg-btn" type="button" data-mg-toast='{"title":"Остановка сварочного робота","description":"СВ-207, участок сборки","tone":"err","duration":8000}'>Авария</button>
        <button class="mg-btn" type="button" data-mg-toast='{"title":"Смена 2 началась","tone":"info"}'>Информация</button>` },
      { title: 'Из скрипта, с действием', html: `
        <button class="mg-btn mg-btn--primary" id="toast-act" type="button">Отправить на проверку</button>
        <script>
          document.getElementById('toast-act').addEventListener('click', () => {
            MG.toast({
              title: 'Отправлено мастеру',
              description: 'Заявка ПР-481 ожидает подтверждения',
              tone: 'ok',
              action: { label: 'Отменить', onClick: () => console.log('отмена') }
            });
          });
        <\/script>`, lang: 'html', run: true },
    ],
    usage: `MG.toast({\n  title: 'Заявка создана',\n  description: 'Назначена бригаде Б',\n  tone: 'ok',          // ok | warn | err | info | neutral\n  duration: 5000,      // 0 — не закрывать автоматически\n  action: { label: 'Отменить', onClick() {} }\n});`,
    usageLang: 'js',
    api: [['MG.toast(options)', 'функция', 'Показывает уведомление, возвращает <code>{ close }</code>.'], ['title / description', 'строка', 'Заголовок и пояснение.'], ['tone', 'строка', '<code>ok</code>, <code>warn</code>, <code>err</code>, <code>info</code>, <code>neutral</code>.'], ['duration', 'число', 'Миллисекунды. По умолчанию 5000.'], ['data-mg-toast=\'{…}\'', 'атрибут', 'Показ без скрипта: JSON с теми же параметрами.']],
    a11y: [['role="status"', 'Объявляется без прерывания. Для tone=err — role="alert"'], ['Пауза при наведении', 'Время на прочтение'], ['Кнопка закрытия', 'Всегда доступна с клавиатуры']],
    tokens: ['--mg-glass-3', '--mg-blur-3', '--mg-ok', '--mg-warn', '--mg-err', '--mg-info'],
  });

  D.add({
    id: 'alert', type: 'component', group: 'Обратная связь', title: 'Сообщение', name: 'Alert', cls: '.mg-alert',
    desc: 'Постоянное сообщение внутри страницы: авария, предупреждение, подсказка. В отличие от уведомления не исчезает само.',
    examples: [
      { title: 'Тона', layout: 'col', html: `
        <div class="mg-alert" data-tone="err" role="alert">${ic('alert-circle')}<div><div class="mg-alert__title">Остановка сварочного робота</div><div class="mg-alert__desc">СВ-207, участок сборки. Назначен дежурный наладчик.</div></div><a class="mg-btn mg-btn--sm mg-alert__act" href="/components/alert">Открыть заявку</a></div>
        <div class="mg-alert" data-tone="warn">${ic('alert-triangle')}<div><div class="mg-alert__title">Плановое ТО через 2 дня</div><div class="mg-alert__desc">Пресс ПР-114 будет остановлен на 3 часа.</div></div></div>
        <div class="mg-alert" data-tone="ok">${ic('check-circle')}<div><div class="mg-alert__title">Контроль пройден</div><div class="mg-alert__desc">Партия 481-А допущена к отгрузке.</div></div></div>
        <div class="mg-alert" data-tone="info">${ic('info')}<div><div class="mg-alert__title">Смена 2 начнётся в 16:00</div></div></div>` },
    ],
    usage: `<div class="mg-alert" data-tone="warn" role="status">\n  <svg class="mg-ic">…</svg>\n  <div>\n    <div class="mg-alert__title">Заголовок</div>\n    <div class="mg-alert__desc">Пояснение</div>\n  </div>\n</div>`,
    api: [['data-tone', 'атрибут', '<code>ok</code>, <code>warn</code>, <code>err</code>, <code>info</code>.'], ['.mg-alert__act', 'класс', 'Кнопка действия справа.']],
    a11y: [['role="alert"', 'Для срочных сообщений об авариях'], ['role="status"', 'Для остальных'], ['Не только цвет', 'Иконка и заголовок дублируют тон']],
    tokens: ['--mg-ok', '--mg-warn', '--mg-err', '--mg-info', '--mg-glass-1'],
  });
