/* ==========================================================================
   Реестр страниц документации. Каждая страница — объект:
     component  { id, group, title, name, cls, js, desc, examples[], usage, api[], a11y[], tokens[], isNew }
     doc        { id, group, title, desc, render() → html, mount(el) }
     block      { id, group:'Блоки', title, desc, html }
   ========================================================================== */

export interface Page {
  id: string;
  type: 'component' | 'doc' | 'block';
  group: string;
  title: string;
  route: string;
  wide?: boolean;
  /** Позиция внутри группы (меньше — выше). Без значения страница идёт в конце, в порядке добавления. */
  order?: number;
  isNew?: boolean;
  name?: string;
  cls?: string;
  keywords?: string;
  // остальные поля зависят от типа страницы
  [key: string]: any;
}

type PageInput = Omit<Page, 'route'> & { route?: string };

const order = ['Начало работы', 'Действия', 'Формы', 'Данные', 'Навигация', 'Оверлеи', 'Обратная связь', 'Блоки', 'Примеры'];

export const DOCS = {
  pages: [] as Page[],
  order,
  /** Примеры кода пока скрыты: кит на стадии эскиза. */
  showCode: false,
  /** Заглушка: блоки кода не показываются, пока showCode = false. */
  codeBlock: (_code: string, _lang?: string): string => '',

  add(...list: PageInput[]) {
    list.forEach((p) => {
      const route = p.route || (p.type === 'component' ? '/components/' + p.id : p.type === 'block' ? '/blocks/' + p.id : '/docs/' + p.id);
      const page = { ...p, route } as Page;
      // Повтор модуля (HMR) заменяет страницу. Ищем по id: маршрут мог смениться,
      // и старая запись иначе остаётся в меню второй копией.
      const same = DOCS.pages.findIndex((x) => x.id === page.id && x.type === page.type);
      if (same >= 0) DOCS.pages[same] = page;
      else DOCS.pages.push(page);
      for (let i = DOCS.pages.length - 1; i >= 0; i--) {
        const x = DOCS.pages[i];
        if (x !== page && (x.route === page.route || (x.id === page.id && x.type === page.type))) DOCS.pages.splice(i, 1);
      }
    });
  },
  byRoute(r: string): Page | undefined {
    return DOCS.pages.find((p) => p.route === r);
  },
  /** Страницы в порядке сайдбара: по ним строятся навигация и «назад / вперёд». */
  sorted(): Page[] {
    const idx = (g: string) => {
      const i = order.indexOf(g);
      return i < 0 ? 99 : i;
    };
    return DOCS.pages
      .map((p, i) => [p, i] as const)
      .sort((a, b) => idx(a[0].group) - idx(b[0].group) || (a[0].order ?? 100) - (b[0].order ?? 100) || a[1] - b[1])
      .map((x) => x[0]);
  },
};
