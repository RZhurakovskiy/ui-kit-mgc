// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Разделы, которые строятся на следующих этапах плана: Примеры и Showcase */

  const planned = (items) => `<ul class="dx-list" style="margin-top:var(--mg-s4)">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

  D.add({
    id: 'examples', type: 'doc', route: '/examples', group: 'Примеры', title: 'Экраны MES',
    render() {
      return `
      <header class="dx-head"><h1>Экраны MES</h1><p class="dx-lead">Полные страницы, собранные только из компонентов кита, в двух темах: светлой и тёмной.</p></header>
      <div class="dx-prose">
        <div class="mg-empty mg-glass-1" style="border-radius:var(--mg-r-xl);margin-top:var(--mg-s8)">
          <div class="mg-empty__icon">${ic('layers')}</div>
          <div class="mg-empty__title">Готовим на следующем этапе</div>
          <p class="mg-empty__desc">Блоки уже можно собирать в экраны. Три готовых блока лежат в разделе «Блоки».</p>
          <div class="mg-row" style="justify-content:center;margin-top:var(--mg-s3)"><a class="mg-btn mg-btn--primary" href="/blocks">Открыть блоки ${ic('arrow-right')}</a></div>
        </div>
        <h2 id="plan">В плане</h2>
        ${planned(['<strong>Сводка смены</strong> с графиками и лентой событий', '<strong>Реестр заявок</strong> с боковой карточкой заявки', '<strong>Карточка оборудования</strong> с историей и таймлайном', '<strong>Терминал оператора</strong> с крупными кнопками и входом по PIN', '<strong>Планировщик смен</strong>'])}
      </div>`;
    },
  });

  D.add({
    id: 'showcase', type: 'doc', route: '/showcase', group: 'Примеры', title: 'Showcase',
    render() {
      return `
      <header class="dx-head"><h1>Showcase</h1><p class="dx-lead">Витрина, где компоненты и собранные интерфейсы показаны во всей красе: разбор стекла по слоям, X-ray режим, три устройства и сценарий аварии.</p></header>
      <div class="dx-prose">
        <div class="mg-empty mg-glass-1" style="border-radius:var(--mg-r-xl);margin-top:var(--mg-s8)">
          <div class="mg-empty__icon">${ic('zap')}</div>
          <div class="mg-empty__title">Раздел в разработке</div>
          <p class="mg-empty__desc">Сначала доводим кит и блоки до качества, затем собираем витрину поверх них.</p>
        </div>
        <h2 id="plan">Что будет внутри</h2>
        ${planned(['<strong>Разбор стекла</strong>: карточка по скроллу раскладывается на слои', '<strong>X-ray</strong>: экран разбирается на компоненты, клик ведёт в документацию', '<strong>Три устройства</strong> с общим переключателем «Светлая, Тёмная»', '<strong>Сценарий «Авария на линии»</strong>: баннер, панель заявки, уведомление', '<strong>До и После</strong>: типовой MES против MGC Glass', '<strong>Лаборатория стекла</strong> (уже доступна на странице «Темизация»)'])}
      </div>`;
    },
  });
