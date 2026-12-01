// @ts-nocheck
import { DOCS as D } from './registry';
import { ic, esc } from '../kit/util';
/* Раздел «Примеры» собирается отдельным заходом. */

  const planned = (items) => `<ul class="dx-list" style="margin-top:var(--mg-s4)">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

  D.add({
    id: 'examples', type: 'doc', route: '/examples', group: 'Примеры', title: 'Экраны MES',
    render() {
      return `
      <header class="dx-head"><h1>Экраны MES</h1><p class="dx-lead">Полные страницы, собранные только из компонентов кита, в двух темах: светлой и тёмной.</p></header>
      <div class="dx-prose">
        ${process.env.NEXT_PUBLIC_ANDON_LOCAL_BUILD !== '1' ? '' : `<div class="mg-empty mg-glass-1" style="border-radius:var(--mg-r-xl);margin-top:var(--mg-s8)">
          <div class="mg-empty__icon">${ic('factory')}</div>
          <div class="mg-empty__title">Андон автомобильного производства</div>
          <p class="mg-empty__desc">Пять лейаутов, рабочие места, простои, дефекты и отчёт мастера.</p>
          <div class="mg-row" style="justify-content:center;margin-top:var(--mg-s3)"><a class="mg-btn mg-btn--primary" href="/demo/andon/" target="_self">Открыть демо Андона ${ic('arrow-right')}</a></div>
        </div>`}
        <h2 id="plan">В плане</h2>
        ${planned(['<strong>Сводка смены</strong> с графиками и лентой событий', '<strong>Реестр заявок</strong> с боковой карточкой заявки', '<strong>Карточка оборудования</strong> с историей и таймлайном', '<strong>Терминал оператора</strong> с крупными кнопками и входом по PIN', '<strong>Планировщик смен</strong>'])}
      </div>`;
    },
  });

