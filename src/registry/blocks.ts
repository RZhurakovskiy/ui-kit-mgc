// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Блоки: готовые секции интерфейса MES, собранные только из компонентов кита */

  const HOURS = ['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17'];
  const OUT = [112, 128, 131, 124, 96, 118, 135, 129, 122, 88, 126, 133];

  const ROWS = [
    ['ПР-481', 'Сварочный робот СВ-207', 'Простой', 'err', 74, 'Б. Кузнецов'],
    ['ПР-480', 'Пресс гидравлический ПР-114', 'В работе', 'warn', 38, 'А. Орлов'],
    ['ПР-479', 'Конвейер упаковки КН-031', 'Новая', 'info', 0, 'Не назначен'],
    ['ПР-478', 'Камера покраски ПК-052', 'Выполнена', 'ok', 22, 'Е. Воронова'],
    ['ПР-477', 'Токарный станок ТС-118', 'Выполнена', 'ok', 15, 'Д. Лебедев'],
  ];

  /* ---------- общий каталог ---------- */
  D.add({
    id: 'blocks', type: 'doc', route: '/blocks', group: 'Блоки', title: 'Обзор блоков', wide: true,
    render() {
      const list = D.pages.filter((p) => p.type === 'block');
      return `
      <header class="dx-head"><h1>Блоки</h1><p class="dx-lead">Готовые секции интерфейса MES. Каждый блок собран только из компонентов кита и адаптируется к ширине контейнера. Откройте блок и переключите ширину превью.</p></header>
      <div class="dx-block-list">
        ${list.map((p) => `<a class="mg-glass-2" href="#${p.route}"><span class="mg-badge" data-tone="info" style="justify-self:start">${p.category}</span><b>${p.title}</b><p>${p.desc}</p><span class="mg-link" style="justify-self:start">Открыть ${ic('arrow-right')}</span></a>`).join('')}
      </div>`;
    },
  });

  /* ---------- 1. Сводка смены ---------- */
  D.add({
    id: 'shift-summary', type: 'block', group: 'Блоки', category: 'Dashboard', title: 'Сводка смены',
    desc: 'Показатели смены, выпуск по часам и активные простои на одном экране мастера.',
    parts: 'Сегментный переключатель, кнопка, четыре показателя, график выпуска на чистом CSS, список простоев со статусами.',
    html: `
<style>
.blk{container-type:inline-size;display:grid;gap:var(--mg-s5);width:100%;text-align:left}
.blk-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--mg-s4);flex-wrap:wrap}
.blk-head h3{font-size:var(--mg-fs-2xl);letter-spacing:-.02em}
.blk-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--mg-s6);padding:var(--mg-s5) var(--mg-s6)}
.blk-cols{display:grid;grid-template-columns:3fr 2fr;gap:var(--mg-s5)}
.blk-bars{position:relative;display:flex;align-items:flex-end;gap:6px;height:190px;margin-top:var(--mg-s4);border-bottom:1px solid var(--mg-line)}
.blk-bars i{flex:1;height:var(--h);border-radius:6px 6px 2px 2px;background:color-mix(in srgb,var(--mg-info) 62%,transparent);transition:filter .2s}
.blk-bars i[data-low]{background:color-mix(in srgb,var(--mg-warn) 70%,transparent)}
.blk-bars i:hover{filter:brightness(1.25)}
.blk-bars::after{content:"";position:absolute;left:0;right:0;bottom:80%;border-top:1px dashed var(--mg-faint)}
.blk-hours{display:flex;gap:6px;margin-top:6px;font:400 11px var(--mg-mono);color:var(--mg-faint)}
.blk-hours span{flex:1;text-align:center}
.blk-legend{display:flex;gap:var(--mg-s4);margin-top:var(--mg-s3);font-size:var(--mg-fs-sm);color:var(--mg-sub)}
.blk-legend span{display:inline-flex;align-items:center;gap:6px}
.blk-legend b{width:10px;height:10px;border-radius:3px;background:var(--c)}
.blk-list{display:grid}
.blk-list>li{display:flex;align-items:center;justify-content:space-between;gap:var(--mg-s3);padding:12px 0;border-bottom:1px solid var(--mg-line)}
.blk-list>li:last-child{border-bottom:0;padding-bottom:0}
.blk-list small{display:block;color:var(--mg-sub);font-size:var(--mg-fs-sm)}
@container (max-width:720px){.blk-kpis{grid-template-columns:repeat(2,1fr);gap:var(--mg-s5)}.blk-cols{grid-template-columns:1fr}}
@container (max-width:460px){.blk-bars{height:140px;gap:3px}.blk-hours{gap:3px}.blk-hours span:nth-child(even){visibility:hidden}}
</style>
<section class="blk" aria-label="Сводка смены">
  <header class="blk-head">
    <div><h3>Сводка смены</h3><p class="mg-sub">Участок сборки · смена 2 · обновлено 14:32</p></div>
    <div class="mg-row">
      <div class="mg-seg" role="radiogroup" aria-label="Период">
        <label><input type="radio" name="blk1-p" checked><span>Смена</span></label>
        <label><input type="radio" name="blk1-p"><span>Сутки</span></label>
        <label><input type="radio" name="blk1-p"><span>Неделя</span></label>
      </div>
      <button class="mg-btn" type="button">${ic('download')} Экспорт</button>
    </div>
  </header>

  <div class="blk-kpis mg-glass-2">
    <div class="mg-kpi"><span class="mg-kpi__label">OEE участка</span><span class="mg-kpi__value">87,4<small>%</small></span><span class="mg-kpi__delta" data-tone="ok">${ic('arrow-up')} 2,1 п.п.</span></div>
    <div class="mg-kpi"><span class="mg-kpi__label">Выпуск</span><span class="mg-kpi__value">1 240<small>шт.</small></span><span class="mg-kpi__delta">План 1 800</span></div>
    <div class="mg-kpi"><span class="mg-kpi__label">Простои</span><span class="mg-kpi__value">46<small>мин</small></span><span class="mg-kpi__delta" data-tone="err">${ic('arrow-up')} 12 мин</span></div>
    <div class="mg-kpi"><span class="mg-kpi__label">Брак</span><span class="mg-kpi__value">0,8<small>%</small></span><span class="mg-kpi__delta" data-tone="ok">${ic('arrow-down')} 0,3 п.п.</span></div>
  </div>

  <div class="blk-cols">
    <article class="mg-card mg-glass-1">
      <header class="mg-card__head"><div><h4 class="mg-card__title">Выпуск по часам</h4><p class="mg-card__desc">Штук в час, цель 120</p></div></header>
      <div class="blk-bars" role="img" aria-label="Выпуск по часам с 06 до 17: от 88 до 135 штук, цель 120. Ниже цели были 10:00 и 15:00.">
        ${OUT.map((v) => `<i style="--h:${(v / 150) * 100}%"${v < 120 ? ' data-low' : ''} data-tip="${v} шт."></i>`).join('')}
      </div>
      <div class="blk-hours" aria-hidden="true">${HOURS.map((h) => `<span>${h}</span>`).join('')}</div>
      <div class="blk-legend"><span><b style="--c:color-mix(in srgb,var(--mg-info) 62%,transparent)"></b>Выше цели</span><span><b style="--c:color-mix(in srgb,var(--mg-warn) 70%,transparent)"></b>Ниже цели</span></div>
    </article>

    <article class="mg-card mg-glass-1">
      <header class="mg-card__head"><div><h4 class="mg-card__title">Активные простои</h4><p class="mg-card__desc">Требуют решения</p></div><span class="mg-badge" data-tone="err">2</span></header>
      <ul class="blk-list">
        <li><div><b>СВ-207</b><small>Остановка робота · 74 мин</small></div><span class="mg-badge" data-tone="err" data-dot>Простой</span></li>
        <li><div><b>ПР-114</b><small>Падение давления · 38 мин</small></div><span class="mg-badge" data-tone="warn" data-dot>В работе</span></li>
        <li><div><b>КН-031</b><small>Плановое ТО · не начато</small></div><span class="mg-badge" data-tone="info" data-dot>Новая</span></li>
      </ul>
    </article>
  </div>
</section>`,
  });

  /* ---------- 2. Реестр заявок ---------- */
  D.add({
    id: 'requests-registry', type: 'block', group: 'Блоки', category: 'Реестр', title: 'Реестр заявок',
    desc: 'Таблица заявок с поиском, фильтрами, сортировкой, выбором строк и пагинацией.',
    parts: 'Поле поиска, combobox участка, сегментный фильтр статусов, таблица с сортировкой и выбором, пагинация.',
    html: `
<style>
.blk{container-type:inline-size;display:grid;gap:var(--mg-s4);width:100%;text-align:left}
.blk-head{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--mg-s4);flex-wrap:wrap}
.blk-head h3{font-size:var(--mg-fs-2xl);letter-spacing:-.02em}
.blk-tools{display:grid;grid-template-columns:minmax(200px,1.4fr) minmax(160px,1fr) auto;gap:var(--mg-s3);align-items:center}
.blk-foot{display:flex;justify-content:space-between;align-items:center;gap:var(--mg-s3);flex-wrap:wrap;padding:10px 16px;border-top:1px solid var(--mg-line);font-size:var(--mg-fs-sm);color:var(--mg-sub)}
@container (max-width:760px){.blk-tools{grid-template-columns:1fr}}
@container (max-width:560px){.blk-hide-sm{display:none}}
</style>
<section class="blk" aria-label="Реестр заявок">
  <header class="blk-head">
    <div><h3>Реестр заявок</h3><p class="mg-sub">48 заявок · 12 открытых</p></div>
    <button class="mg-btn mg-btn--primary" type="button">${ic('plus')} Создать заявку</button>
  </header>
  <div class="blk-tools">
    <div class="mg-input-wrap">${ic('search')}<input class="mg-input" type="search" placeholder="Номер заявки или оборудование" aria-label="Поиск по реестру"></div>
    <select data-mg="select" aria-label="Участок" data-placeholder="Все участки">
      <option value="">Все участки</option><option>Сборка</option><option>Сварка</option><option>Покраска</option><option>Упаковка</option>
    </select>
    <div class="mg-seg" role="radiogroup" aria-label="Статус">
      <label><input type="radio" name="blk2-s" checked><span>Все</span></label>
      <label><input type="radio" name="blk2-s"><span>Открытые</span></label>
      <label><input type="radio" name="blk2-s"><span>Закрытые</span></label>
    </div>
  </div>
  <div class="mg-glass-1" style="border-radius:var(--mg-r-lg);overflow:hidden" data-mg="table">
    <div class="mg-table-wrap">
      <table class="mg-table">
        <thead><tr>
          <th class="shrink"><label class="mg-check"><input type="checkbox" data-select-all aria-label="Выбрать все"></label></th>
          <th data-sort="text">Заявка</th><th data-sort="text">Оборудование</th><th data-sort="text">Статус</th>
          <th class="num blk-hide-sm" data-sort="num">Простой, мин</th><th class="blk-hide-sm" data-sort="text">Исполнитель</th><th class="shrink"><span class="mg-sr">Действия</span></th>
        </tr></thead>
        <tbody>
          ${ROWS.map((r) => `<tr>
            <td class="shrink"><label class="mg-check"><input type="checkbox" data-select-row aria-label="Выбрать ${r[0]}"></label></td>
            <td class="mg-mono">${r[0]}</td><td>${r[1]}</td>
            <td data-v="${r[2]}"><span class="mg-badge" data-tone="${r[3]}" data-dot>${r[2]}</span></td>
            <td class="num blk-hide-sm">${r[4]}</td><td class="blk-hide-sm">${r[5]}</td>
            <td class="shrink"><button class="mg-btn mg-btn--ghost mg-btn--icon mg-btn--sm" type="button" aria-label="Действия для ${r[0]}">${ic('more')}</button></td></tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="blk-foot">
      <span data-selected-count aria-live="polite">Выберите строки для массовых действий</span>
      <nav class="mg-pager" aria-label="Страницы реестра">
        <button class="mg-btn mg-btn--icon mg-btn--sm" type="button" aria-label="Предыдущая" disabled>${ic('chevron-left')}</button>
        <button class="mg-btn mg-btn--sm" type="button" aria-current="page">1</button>
        <button class="mg-btn mg-btn--sm mg-btn--ghost" type="button">2</button>
        <button class="mg-btn mg-btn--sm mg-btn--ghost" type="button">3</button>
        <button class="mg-btn mg-btn--icon mg-btn--sm" type="button" aria-label="Следующая">${ic('chevron-right')}</button>
      </nav>
    </div>
  </div>
</section>`,
  });

  /* ---------- 3. Создание заявки ---------- */
  D.add({
    id: 'request-form', type: 'block', group: 'Блоки', category: 'Формы', title: 'Создание заявки',
    desc: 'Форма заявки на ремонт: оборудование, тип работ, приоритет, описание и уведомления.',
    parts: 'Combobox оборудования, select участка, радио-группа, сегментный приоритет, textarea, дата, переключатель, кнопки.',
    html: `
<style>
.blk{container-type:inline-size;width:100%;text-align:left;display:grid;justify-items:center}
.blk-form{width:min(680px,100%);padding:var(--mg-s6)}
.blk-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--mg-s4) var(--mg-s5)}
.blk-span{grid-column:1/-1}
@container (max-width:560px){.blk-grid{grid-template-columns:1fr}.blk-form{padding:var(--mg-s5)}}
</style>
<section class="blk" aria-label="Создание заявки">
  <form class="blk-form mg-card mg-glass-2" onsubmit="event.preventDefault();MG.toast({title:'Заявка ПР-482 создана',description:'Назначена бригаде Б',tone:'ok'})">
    <header class="mg-card__head"><div><h3 class="mg-card__title" style="font-size:var(--mg-fs-xl)">Новая заявка на ремонт</h3><p class="mg-card__desc">Поля со звёздочкой обязательны</p></div></header>
    <div class="blk-grid">
      <div class="mg-field blk-span">
        <label class="mg-label" for="blk3-eq">Оборудование <span class="mg-req" aria-hidden="true">*</span></label>
        <select id="blk3-eq" data-mg="select" data-searchable data-search-placeholder="Код или название" data-placeholder="Найдите оборудование" required>
          <option value="" disabled selected>Найдите оборудование</option>
          <option>ПР-114 · Пресс гидравлический</option><option>СВ-207 · Сварочный робот</option><option>КН-031 · Конвейер упаковки</option><option>ПК-052 · Камера покраски</option><option>ТС-118 · Токарный станок</option>
        </select>
      </div>
      <div class="mg-field">
        <label class="mg-label" for="blk3-area">Участок</label>
        <select id="blk3-area" data-mg="select" data-placeholder="Выберите участок"><option value="" disabled selected>Выберите участок</option><option>Сборка</option><option>Сварка</option><option>Покраска</option><option>Упаковка</option></select>
      </div>
      <div class="mg-field">
        <label class="mg-label" for="blk3-date">Плановая дата</label>
        <input class="mg-input" id="blk3-date" type="date" value="2026-11-30">
      </div>
      <fieldset class="mg-field" style="border:0;padding:0;margin:0">
        <legend class="mg-label" style="margin-bottom:6px">Тип работ</legend>
        <label class="mg-check"><input type="radio" name="blk3-w" checked> По плану</label>
        <label class="mg-check"><input type="radio" name="blk3-w"> Внепланово</label>
      </fieldset>
      <div class="mg-field">
        <span class="mg-label" id="blk3-pl">Приоритет</span>
        <div class="mg-seg" role="radiogroup" aria-labelledby="blk3-pl" style="justify-self:start">
          <label><input type="radio" name="blk3-p"><span>Низкий</span></label>
          <label><input type="radio" name="blk3-p" checked><span>Обычный</span></label>
          <label><input type="radio" name="blk3-p"><span>Высокий</span></label>
        </div>
      </div>
      <div class="mg-field blk-span">
        <label class="mg-label" for="blk3-ds">Описание неисправности</label>
        <textarea class="mg-input" id="blk3-ds" rows="3" placeholder="Что произошло, на каком узле, когда"></textarea>
        <span class="mg-hint">Чем точнее описание, тем быстрее назначат исполнителя</span>
      </div>
      <label class="mg-check blk-span"><input class="mg-switch" type="checkbox" role="switch" checked> Оповестить мастера смены</label>
    </div>
    <footer class="mg-card__foot">
      <button class="mg-btn mg-btn--ghost" type="button">Отмена</button>
      <button class="mg-btn mg-btn--primary" type="submit">Создать заявку</button>
    </footer>
  </form>
</section>`,
  });
