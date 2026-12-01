# MGC-UI

UI-кит для MES-систем со стеклянной эстетикой и сайт документации. Next.js (App Router) + TypeScript. Кит работает без привязки к фреймворку и подключается в React, Vue 3, Vue 2.7 и Vue 2.6.

## Запуск

```
npm install
npm run dev      # http://localhost:3000
npm run build    # статическая сборка, все страницы генерируются заранее
```

## Демо Андона через Docker

Сначала запустите старый Андон на `127.0.0.1:8082` по инструкции из репозитория [aspm](https://github.com/RZhurakovskiy/aspm). Из корня MGC‑UI соберите и запустите контейнер презентации.

```bash
docker build --platform linux/amd64 -f Dockerfile.demo -t andon-mgc-demo .
docker run -d --pull=never --name andon-mgc-demo -p 127.0.0.1:8083:80 andon-mgc-demo
```

Откройте [новый Андон](http://127.0.0.1:8083/demo/andon/). Моки входят в образ. Для повторного показа запустите созданный контейнер командой `docker start andon-mgc-demo`. Сборка документации для GitHub Pages исключает маршрут демо и его данные.

Файл `src/app/demo/andon/andonDemoData.js` скопирован из `src/mock-data/andonDemoData.js` в aspm. При обновлении набора используйте тот же исходный файл в обоих репозиториях.

## Публикация на Vercel

1. Залейте репозиторий на GitHub, GitLab или Bitbucket.
2. Vercel → Add New Project → выберите репозиторий.
3. Если `mgc-glass` лежит внутри репозитория, укажите **Root Directory** = `mgc-glass`.
4. Framework Preset определится сам (Next.js). Команды сборки менять не нужно. Корень репозитория и есть сайт, Root Directory оставляйте пустым.

## Публикация на GitHub Pages

Сайт проекта откроется по адресу `https://rzhurakovskiy.github.io/ui-kit-mgc/`. Сборка Vercel при этом не меняется.

1. В репозитории: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Пуш в `main` сам запускает workflow `.github/workflows/pages.yml`: команда `npm run build:pages` кладёт статику в `out/`, Actions публикует её.

Локально то же самое: `npm run build:pages`.

## Структура

| Путь | Что там |
| --- | --- |
| `src/kit` | Сам кит: копируйте папку целиком в свой проект |
| `src/kit/styles` | Токены, стекло, база, компоненты, каркас, логотип. `vuetify.css` для проектов с Vuetify |
| `src/kit/runtime` | Поведение компонентов (ядро, компоненты, боковое меню, вторая волна) |
| `src/kit/logo` | Логотипы MGC GROUP |
| `src/kit/state.ts` | Общее хранилище темы и плотности для React и Vue |
| `src/kit/react`, `vue3`, `vue27`, `vue26`, `vue2` | Обёртки под фреймворки |
| `examples/vue3`, `vue27`, `vue26` | Рабочие примеры на Vite |
| `src/registry` | Страницы документации: компоненты, блоки, токены, подключение |
| `src/components` | Оболочка сайта: верхняя панель, меню, поиск, оглавление |
| `src/app` | Маршруты Next.js (один catch-all по реестру) |
| `public/fonts` | IBM Plex Sans и Mono, латиница и кириллица |

Темы: «Системная», «Светлая», «Тёмная». Значение на `<html data-theme>` всегда `light` или `dark`.

## Подключение

- React: `MGProvider` и хуки `useMG`, `useTheme`, `useDensity`.
- Vue 3: `app.use(MGPlugin)`, затем `useMG`, `useToast` и компоненты `MgIcon`, `MgLogo`, `MgSelect`.
- Vue 2.7 и 2.6: `Vue.use(MGPlugin)`, Options API через `this.$mg` и миксин, Composition API через те же хуки.

Подробности на страницах «Установка», «Vue 3», «Vue 2» в документации.

## Дорожная карта

См. `PLAN.md`. Отложено: диаграммы на SVG, канбан, resizable, carousel.
