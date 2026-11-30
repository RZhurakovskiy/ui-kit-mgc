/* Начало работы: Vue 3, Vue 2.7 и 2.6. Все фрагменты проверены на чистых проектах из папки examples:
   Vite 7 + Vue 3.5 + vue-tsc, Vite 7 + Vue 2.7, Vite 4 + Vue 2.6 + @vue/composition-api. */
import { DOCS as D } from './registry';
import { code } from './code';
import { H2, head, note, table } from './ui';

/* ======================= Общие фрагменты ======================= */

const treeVue = (adapter: string, extra = '') => `src/
  kit/
    index.ts           (нужен только React-проектам, можно не копировать)
    types.ts, state.ts, toast.ts, util.ts, sprite.ts, theme-script.ts
    styles/            tokens.css, glass.css, base.css, components.css, layout.css, controls.css, logo.css, index.css
    runtime/           core.ts, components.ts, extra.ts, load.ts
    logo/              logo.ts, paths.ts
    ${adapter}${extra}
public/
  fonts/               IBM Plex Sans и Mono (10 файлов .woff2)`;

const INDEX_HTML = `<!doctype html>
<html lang="ru" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <title>MES</title>
    <!-- Тема и плотность до первой отрисовки: без вспышки -->
    <script>
      (function(){var r=document.documentElement,t='system',d=null;
      try{t=localStorage.getItem('mg:theme')||'system';d=localStorage.getItem('mg:density');}catch(e){}
      if(t!=='light'&&t!=='dark')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';
      r.dataset.theme=t;if(d)r.dataset.density=d;})();
    </script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`;

/* ======================= Vue 3 ======================= */

const V3_MAIN = `import { createApp } from 'vue';
import { MGPlugin } from '@/kit/vue3';
import '@/kit/styles/index.css';
import App from './App.vue';

createApp(App).use(MGPlugin).mount('#app');`;

const V3_VITE = `import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});`;

const V3_TSCONFIG = `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src/**/*.ts", "src/**/*.vue"]
}`;

const V3_APP = `<script setup lang="ts">
import { useDensity, useTheme, useToast } from '@/kit/vue3';

const { theme, resolvedTheme, setTheme } = useTheme();
const { density, setDensity } = useDensity();
const { toast } = useToast();
</script>

<template>
  <MgSprite />
  <div class="mg-backdrop" aria-hidden="true" />

  <header class="mg-topbar mg-glass-1">
    <MgLogo variant="horizontal" :height="20" title="MGC GROUP" />
    <span class="mg-topbar__spacer" />
    <button
      v-for="t in (['system', 'light', 'dark'] as const)"
      :key="t"
      class="mg-btn mg-btn--sm"
      :aria-pressed="theme === t"
      @click="setTheme(t)"
    >
      {{ t }}
    </button>
  </header>

  <button class="mg-btn mg-btn--primary" @click="toast({ title: 'Заявка создана', tone: 'ok' })">
    <MgIcon name="plus" /> Новая заявка
  </button>
</template>`;

const V3_OPTIONS = `<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  computed: {
    isDark(): boolean {
      return this.$mg.resolvedTheme === 'dark';
    },
  },
  methods: {
    flip() {
      this.$mg.setTheme(this.isDark ? 'light' : 'dark');
    },
    async save() {
      await this.$mg.toast({ title: 'Сохранено', tone: 'ok' });
    },
  },
});
</script>

<template>
  <p>Сейчас: {{ $mg.resolvedTheme }}, плотность {{ $mg.density }}</p>
  <button class="mg-btn" @click="flip">Сменить тему</button>
  <button class="mg-btn" @click="save">Сохранить</button>
</template>`;

const NUXT3_PLUGIN = `// plugins/mgc-glass.ts — без суффикса: плагин выполняется и на сервере, и в браузере
import { MGPlugin } from '~/kit/vue3';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(MGPlugin);
});`;

const NUXT3_CONFIG = `// nuxt.config.ts
import { THEME_SCRIPT } from './kit/theme-script';

export default defineNuxtConfig({
  css: ['~/kit/styles/index.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      script: [{ innerHTML: THEME_SCRIPT, tagPosition: 'head' }],
    },
  },
});`;

const NUXT3_LAYOUT = `<!-- app.vue -->
<template>
  <MgSprite />
  <div class="mg-backdrop" aria-hidden="true" />
  <NuxtPage />
</template>`;

const VUETIFY3 = `// main.ts
import 'vuetify/styles';
import '@/kit/styles/vuetify.css'; // после стилей Vuetify

import { createApp } from 'vue';
import { createVuetify } from 'vuetify';
import { MGPlugin } from '@/kit/vue3';
import App from './App.vue';

createApp(App).use(createVuetify()).use(MGPlugin).mount('#app');`;

D.add({
  id: 'vue3', type: 'doc', group: 'Начало работы', title: 'Vue 3', order: 14.2,
  keywords: 'vue 3 vite nuxt composition options api plugin composable usetheme mgplugin vuetify vue-tsc',
  render() {
    return `
    ${head('Vue 3', 'Подключение MGC Glass к проекту на Vue 3: плагин, composables для Composition API, глобальный $mg для Options API, Nuxt 3 и Vuetify.')}
    <div class="dx-prose">
      ${H2('podklyuchenie', 'Подключение за четыре шага')}
      <ol class="dx-steps">
        <li><h3>Скопируйте файлы</h3>
          <p>Те же папки, что для React, только вместо <code>kit/react</code> берётся <code>kit/vue3</code>. Шрифты положите в <code>public/fonts</code>:</p>
          ${code(treeVue('vue3/           index.ts (плагин, composables, MgIcon, MgLogo, MgSprite, MgSelect)'), 'text')}</li>
        <li><h3>Настройте алиас <code>@</code></h3>
          <p>Импорты в документации идут от <code>@/kit</code>. В проекте Vite с шаблоном <code>vue-ts</code> алиас нужно добавить самому:</p>
          ${code(V3_VITE, 'ts', 'vite.config.ts')}
          ${code(V3_TSCONFIG, 'json', 'tsconfig.json')}</li>
        <li><h3>Поставьте тему до первой отрисовки</h3>
          <p>Короткий скрипт в <code>&lt;head&gt;</code> выставляет тему и плотность из <code>localStorage</code>. Тогда страница не мигает не той темой:</p>
          ${code(INDEX_HTML, 'html', 'index.html')}</li>
        <li><h3>Подключите плагин и стили</h3>
          <p>Плагин загружает поведение кита, регистрирует компоненты <code>MgIcon</code>, <code>MgLogo</code>, <code>MgSprite</code>, <code>MgSelect</code> и добавляет <code>this.$mg</code>:</p>
          ${code(V3_MAIN, 'ts', 'src/main.ts')}</li>
      </ol>
      <p>Параметры плагина: <code>app.use(MGPlugin, { autoInit: false })</code> отключает слежение за DOM, <code>{ components: false }</code> не регистрирует компоненты глобально, тогда их импортируют вручную.</p>

      ${H2('composition', 'Composition API')}
      <p>Тема, плотность и уведомления доступны composables. Они возвращают <code>computed</code>, поэтому в шаблоне значения подставляются без <code>.value</code>:</p>
      ${code(V3_APP, 'vue', 'src/App.vue')}
      ${table(['Composable', 'Что возвращает'], [
        ['<code>useTheme()</code>', '<code>theme</code> (выбор пользователя), <code>resolvedTheme</code> (<code>light</code> или <code>dark</code>), <code>setTheme(t)</code>.'],
        ['<code>useDensity()</code>', '<code>density</code>, <code>setDensity(d)</code>: <code>comfortable</code>, <code>compact</code>, <code>terminal</code>.'],
        ['<code>useToast()</code>', '<code>toast(options)</code> с теми же параметрами, что в React.'],
        ['<code>useMG()</code>', 'Всё перечисленное и <code>ready</code>: поведение кита загружено.'],
      ])}
      ${note('info', 'Состояние общее', 'Тема и плотность живут в одном хранилище на всё приложение, как <code>MGProvider</code> в React. Вызывать composable можно в любом количестве компонентов, подписки создаются один раз.')}

      ${H2('options', 'Options API')}
      <p>Плагин кладёт реактивный объект <code>$mg</code> в каждый компонент. Поля читаются в <code>computed</code> и шаблоне, методы вызываются как обычно:</p>
      ${code(V3_OPTIONS, 'vue', 'src/components/OptionsDemo.vue')}
      <p>Типы для <code>this.$mg</code> подключаются вместе с <code>kit/vue3</code>: в <code>defineComponent</code> подсказки и проверки работают без дополнительных объявлений.</p>

      ${H2('komponenty', 'Компоненты кита')}
      <p>Разметка из раздела «Компоненты» переносится в шаблон как есть: <code>class</code>, <code>data-*</code>, <code>aria-*</code> и <code>role</code> остаются прежними. Событие меню слушается как <code>@mg:select</code>, значение приходит в <code>e.detail.value</code>. Выпадающему списку нужна обёртка <code>MgSelect</code> с <code>v-model</code>. Подробности и примеры: <a class="mg-link" href="/docs/vue-usage">Компоненты во Vue</a>.</p>

      ${H2('nuxt', 'Nuxt 3')}
      <p>Плагин безопасен для серверного рендера: поведение кита загружается только в браузере, а на сервере остаётся регистрация компонентов и <code>$mg</code>. Поэтому отдельный клиентский плагин (с суффиксом <code>.client</code>) не нужен, а <code>MgIcon</code>, <code>MgLogo</code> и <code>MgSprite</code> попадают в серверную разметку. Стили и скрипт темы кладутся в конфиг:</p>
      ${code(NUXT3_PLUGIN, 'ts', 'plugins/mgc-glass.ts')}
      ${code(NUXT3_CONFIG, 'ts', 'nuxt.config.ts')}
      ${code(NUXT3_LAYOUT, 'vue', 'app.vue')}
      ${note('warn', 'Гидрация', 'Скрипт темы меняет <code>data-theme</code> на <code>&lt;html&gt;</code> до гидрации. Если в консоли появится предупреждение о несовпадении атрибутов, добавьте <code>data-theme="dark"</code> в <code>htmlAttrs</code> конфига.')}
      ${note('info', 'Как проверено', 'Серверный рендер проверен скриптом <code>examples/vue3/ssr-check.mjs</code>: приложение из примера собирается через <code>vue/server-renderer</code> без <code>window</code> и <code>document</code>. Проект на Nuxt целиком не собирался, поэтому настройки Nuxt выше опираются на документацию Nuxt.')}

      ${H2('vuetify', 'Vuetify 3')}
      <p>Vuetify приносит свой сброс стилей, и глобальные правила кита (<code>body</code>, заголовки, ссылки) с ним спорят. Для таких проектов есть отдельный вход <code>vuetify.css</code>: те же компоненты и токены, но без глобальных правил. Подключайте его после стилей Vuetify:</p>
      ${code(VUETIFY3, 'ts')}
      ${table(['Что', 'Как сочетать'], [
        ['Кнопки, поля, карточки', 'Берите либо классы <code>mg-*</code>, либо <code>v-*</code> из Vuetify в одном экране. Смешивать в одном блоке не стоит: у них разные размеры и высоты.'],
        ['Тема', 'Тема кита живёт в <code>data-theme</code> на <code>&lt;html&gt;</code>. Чтобы Vuetify следовал за ней, вызывайте <code>vuetify.theme.global.name.value = resolvedTheme.value</code> из <code>watch</code>.'],
        ['Фон', 'Не закрашивайте <code>body</code> сплошным цветом, если нужен эффект стекла: оставьте <code>.mg-backdrop</code> под приложением.'],
        ['Иконки', 'У кита свой спрайт (<code>MgSprite</code>), Material Design Icons от Vuetify не нужны для компонентов <code>mg-*</code>.'],
      ])}
      ${note('info', 'Как проверено', 'В <code>vuetify.css</code> нет правил для <code>html</code>, <code>body</code> и <code>*</code>, кроме токенов в <code>:root</code>. Проект с настоящим Vuetify целиком не собирался, поэтому порядок подключения и синхронизацию темы проверьте у себя.')}

      ${H2('typescript', 'TypeScript')}
      <p>Проверено на <code>vue-tsc</code> 3 в строгом режиме. Три замечания:</p>
      <ul class="dx-list">
        <li>Обработчик события кита типизируйте параметром: <code>function onMenu(e: CustomEvent&lt;{ value: string }&gt;)</code>.</li>
        <li>Для импорта <code>.vue</code> файлов нужен <code>env.d.ts</code> с объявлением модуля <code>*.vue</code>. Шаблон <code>create-vue</code> создаёт его сам.</li>
        <li>Типы кита (<code>ThemePreference</code>, <code>ToastOptions</code>, <code>IconName</code>, <code>MgSelectOption</code>) экспортируются из <code>@/kit/vue3</code>.</li>
      </ul>

      ${H2('proverka', 'Что проверено')}
      <p>Рабочий проект лежит в репозитории: <code>examples/vue3</code>. В нём плагин, composables, Options API, динамические вкладки, меню, диалог, уведомления, <code>MgSelect</code> и числовой ввод с <code>v-model</code>. Запуск: <code>npm install</code>, затем <code>npm run dev</code>.</p>
    </div>`;
  },
});

/* ======================= Vue 2 ======================= */

const V27_MAIN = `import Vue from 'vue';
import { MGPlugin } from '@/kit/vue27';
import '@/kit/styles/index.css';
import App from './App.vue';

Vue.use(MGPlugin);

new Vue({ render: (h) => h(App) }).$mount('#app');`;

const V27_VITE = `import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});`;

const V27_SETUP = `<script setup lang="ts">
import { ref } from 'vue';
import { useTheme, useToast, type MgSelectOption } from '@/kit/vue27';

const { theme, setTheme } = useTheme();
const { toast } = useToast();

const area = ref<string | number | null>('weld');
const areas: MgSelectOption[] = [
  { value: 'asm', label: 'Сборка' },
  { value: 'weld', label: 'Сварка' },
];
</script>

<template>
  <div>
    <MgSprite />
    <button
      v-for="t in ['system', 'light', 'dark']"
      :key="t"
      class="mg-btn mg-btn--sm"
      :aria-pressed="theme === t ? 'true' : 'false'"
      @click="setTheme(t)"
    >
      {{ t }}
    </button>
    <MgSelect v-model="area" :options="areas" placeholder="Участок" />
    <button class="mg-btn mg-btn--primary" @click="toast({ title: 'Готово', tone: 'ok' })">Тост</button>
  </div>
</template>`;

const V2_OPTIONS = `<script lang="ts">
import Vue from 'vue';

export default Vue.extend({
  computed: {
    isDark(): boolean {
      return this.$mg.resolvedTheme === 'dark';
    },
  },
  methods: {
    flip(): void {
      this.$mg.setTheme(this.isDark ? 'light' : 'dark');
    },
  },
});
</script>

<template>
  <button class="mg-btn" @click="flip">
    Сейчас: {{ $mg.resolvedTheme }}
  </button>
</template>`;

const V26_MAIN = `import Vue from 'vue';
import VueCompositionAPI from '@vue/composition-api'; // только если нужны composables
import { MGPlugin } from '@/kit/vue26';
import '@/kit/styles/index.css';
import App from './App.vue';

Vue.use(VueCompositionAPI);
Vue.use(MGPlugin);

new Vue({ render: (h) => h(App) }).$mount('#app');`;

const V26_VITE = `import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
// Vue 2.6 требует старый плагин: @vitejs/plugin-vue2 работает только с Vue 2.7+
import { createVuePlugin } from 'vite-plugin-vue2';

export default defineConfig({
  plugins: [createVuePlugin()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
});`;

const V26_COMPOSITION = `<script lang="ts">
import { defineComponent, ref } from '@vue/composition-api';
import { useTheme, useToast } from '@/kit/vue26/composition';

export default defineComponent({
  setup() {
    const { theme, setTheme } = useTheme();
    const { toast } = useToast();
    const saved = ref(false);

    async function save() {
      await toast({ title: 'Сохранено', tone: 'ok' });
      saved.value = true;
    }
    return { theme, setTheme, save, saved };
  },
});
</script>`;

const V26_MIXIN = `import Vue from 'vue';
import { mgMixin } from '@/kit/vue26';

export default Vue.extend({
  mixins: [mgMixin],
  computed: {
    label(): string {
      return this.mgResolvedTheme === 'dark' ? 'Тёмная' : 'Светлая';
    },
  },
  methods: {
    flip(): void {
      this.mgSetTheme(this.mgResolvedTheme === 'dark' ? 'light' : 'dark');
    },
  },
});`;

const NUXT2 = `// plugins/mgc-glass.ts
import Vue from 'vue';
import { MGPlugin } from '~/kit/vue27'; // или vue26

Vue.use(MGPlugin);

// nuxt.config.js
import { THEME_SCRIPT } from './kit/theme-script';

export default {
  css: ['~/kit/styles/index.css'],
  plugins: ['~/plugins/mgc-glass.ts'],
  head: {
    htmlAttrs: { lang: 'ru' },
    script: [{ innerHTML: THEME_SCRIPT, type: 'text/javascript' }],
    __dangerouslyDisableSanitizers: ['script'],
  },
};`;

const VUETIFY2 = `// main.ts
import Vue from 'vue';
import Vuetify from 'vuetify';
import 'vuetify/dist/vuetify.min.css';
import '@/kit/styles/vuetify.css'; // после стилей Vuetify
import { MGPlugin } from '@/kit/vue27';

Vue.use(Vuetify);
Vue.use(MGPlugin);`;

D.add({
  id: 'vue2', type: 'doc', group: 'Начало работы', title: 'Vue 2', order: 14.4,
  keywords: 'vue 2 vue2 2.7 2.6 composition options api mixin observable nuxt 2 vuetify vue cli webpack',
  render() {
    return `
    ${head('Vue 2', 'Подключение к Vue 2.7 и 2.6. Для обеих версий есть Options API, для 2.7 Composition API встроен, для 2.6 он подключается пакетом @vue/composition-api.')}
    <div class="dx-prose">
      ${note('warn', 'Vue 2 больше не поддерживается', 'Поддержка Vue 2 закончилась 31 декабря 2023 года. Адаптеры сделаны для существующих проектов и миграции. Для нового проекта берите <a class="mg-link" href="/docs/vue3">Vue 3</a>.')}

      ${H2('versiya', 'Какую версию выбрать')}
      ${table(['', 'Vue 2.7', 'Vue 2.6'], [
        ['Адаптер', '<code>kit/vue27</code>', '<code>kit/vue26</code> и <code>kit/vue26/composition</code>'],
        ['Options API', '<code>this.$mg</code>, миксин <code>mgMixin</code>', '<code>this.$mg</code>, миксин <code>mgMixin</code>'],
        ['Composition API', 'Встроен: <code>useTheme</code>, <code>useDensity</code>, <code>useToast</code>, <code>useMG</code>', 'Через <code>@vue/composition-api</code>: те же composables из <code>kit/vue26/composition</code>'],
        ['<code>&lt;script setup&gt;</code>', 'Работает', 'Нет: пишите <code>setup()</code> в <code>defineComponent</code>'],
        ['Сборка', 'Vite 7 + <code>@vitejs/plugin-vue2</code>, Vue CLI 5', 'Vite 4 + <code>vite-plugin-vue2</code>, Vue CLI 5 (webpack)'],
        ['Проверено', 'Vue 2.7.16, <code>vue-tsc</code> 2', 'Vue 2.6.14, <code>vue-tsc</code> 2'],
      ])}
      <p>Общая часть (мост к состоянию, компоненты <code>MgIcon</code>, <code>MgLogo</code>, <code>MgSprite</code>, <code>MgSelect</code>) лежит в <code>kit/vue2</code>. Её копируют вместе с любым из двух адаптеров.</p>

      ${H2('v27', 'Vue 2.7')}
      <ol class="dx-steps">
        <li><h3>Скопируйте файлы</h3>
          ${code(treeVue('vue2/           index.ts (общая часть)\n    vue27/          index.ts (плагин и composables)'), 'text')}</li>
        <li><h3>Сборка</h3>
          <p>Для Vite нужен плагин <code>@vitejs/plugin-vue2</code> и алиас <code>@</code>:</p>
          ${code(V27_VITE, 'ts', 'vite.config.ts')}</li>
        <li><h3>Скрипт темы в <code>index.html</code></h3>
          <p>Тот же код, что на странице <a class="mg-link" href="/docs/vue3">Vue 3</a>: скрипт в <code>&lt;head&gt;</code> выставляет тему и плотность до отрисовки.</p></li>
        <li><h3>Плагин и стили</h3>
          ${code(V27_MAIN, 'ts', 'src/main.ts')}</li>
      </ol>
      <p>Composition API в <code>&lt;script setup&gt;</code> работает так же, как во Vue 3. В шаблоне Vue 2 у <code>aria-pressed</code> нужно строковое значение, булево <code>false</code> удалит атрибут:</p>
      ${code(V27_SETUP, 'vue', 'src/App.vue')}

      ${H2('options', 'Options API')}
      <p>Подходит для обеих версий. Плагин добавляет в каждый компонент реактивный <code>this.$mg</code>:</p>
      ${code(V2_OPTIONS, 'vue', 'src/components/ThemeButton.vue')}
      ${table(['Поле или метод', 'Что делает'], [
        ['<code>$mg.theme</code>', 'Выбор пользователя: <code>system</code>, <code>light</code> или <code>dark</code>.'],
        ['<code>$mg.resolvedTheme</code>', 'Применённая тема: <code>light</code> или <code>dark</code>.'],
        ['<code>$mg.density</code>', '<code>comfortable</code>, <code>compact</code> или <code>terminal</code>.'],
        ['<code>$mg.ready</code>', 'Поведение кита загружено.'],
        ['<code>$mg.setTheme(t)</code>, <code>$mg.setDensity(d)</code>', 'Меняют тему и плотность.'],
        ['<code>$mg.toast(options)</code>', 'Показывает уведомление, возвращает промис с дескриптором.'],
      ])}
      <p>Если глобальные свойства не нужны, подключите миксин вместо плагина-свойства: <code>mgTheme</code>, <code>mgResolvedTheme</code>, <code>mgDensity</code>, <code>mgReady</code> и методы <code>mgSetTheme</code>, <code>mgSetDensity</code>, <code>mgToast</code>:</p>
      ${code(V26_MIXIN, 'ts')}

      ${H2('v26', 'Vue 2.6')}
      <ol class="dx-steps">
        <li><h3>Скопируйте файлы</h3>
          ${code(treeVue('vue2/           index.ts (общая часть)\n    vue26/          index.ts (плагин), composition.ts (composables)'), 'text')}</li>
        <li><h3>Сборка</h3>
          <p>Новый <code>@vitejs/plugin-vue2</code> требует Vue 2.7. Для 2.6 берите <code>vite-plugin-vue2</code> с Vite 4 или Vue CLI 5:</p>
          ${code(V26_VITE, 'ts', 'vite.config.ts')}</li>
        <li><h3>Плагины и стили</h3>
          <p>Если composables не нужны, <code>@vue/composition-api</code> можно не ставить:</p>
          ${code(V26_MAIN, 'ts', 'src/main.ts')}</li>
      </ol>
      <p>Composition API для Vue 2.6 берётся из отдельного файла, чтобы проекты на Options API не тянули лишний пакет:</p>
      ${code(V26_COMPOSITION, 'vue', 'src/components/SaveButton.vue')}
      ${note('info', 'Порядок вызовов', 'Composables создают <code>computed</code> при первом вызове, а не при импорте. Поэтому <code>Vue.use(VueCompositionAPI)</code> можно ставить в <code>main.ts</code> после импортов, как обычно.')}

      ${H2('nuxt', 'Nuxt 2')}
      <p>Плагин можно регистрировать как обычный, без <code>mode: 'client'</code>: на сервере он только регистрирует компоненты и <code>$mg</code>, а поведение кита запускается лишь в браузере. Скрипт темы подставьте в <code>head</code> с отключённой очисткой. Серверный рендер у адаптеров Vue 2 отдельно не прогонялся: проверен только Vue 3.</p>
      ${code(NUXT2, 'ts')}

      ${H2('vuetify', 'Vuetify 2')}
      <p>Vuetify 2 приносит свой сброс и типографику. Подключите <code>vuetify.css</code> вместо <code>index.css</code>, он не содержит глобальных правил для <code>body</code>, заголовков и ссылок:</p>
      ${code(VUETIFY2, 'ts')}
      <p>Остальные рекомендации те же, что для <a class="mg-link" href="/docs/vue3#vuetify">Vuetify 3</a>.</p>

      ${H2('komponenty', 'Компоненты кита')}
      <p>В Vue 2 разметка переносится так же, как во Vue 3. Событие меню слушается как <code>@mg:select</code>. Для списка с <code>v-model</code> есть <code>MgSelect</code> (модель <code>value</code> и событие <code>input</code>). Подробнее: <a class="mg-link" href="/docs/vue-usage">Компоненты во Vue</a>.</p>

      ${H2('proverka', 'Что проверено')}
      <p>В репозитории лежат два рабочих проекта: <code>examples/vue27</code> и <code>examples/vue26</code>. В каждом плагин, composables, Options API, динамические вкладки, меню, диалог, уведомления, <code>MgSelect</code> и числовой ввод с <code>v-model</code>, типы проверены <code>vue-tsc</code>.</p>
    </div>`;
  },
});

/* ======================= Компоненты во Vue ======================= */

const VUE_MENU = `<script setup lang="ts">
import { ref } from 'vue';

const last = ref('');
function onMenu(e: CustomEvent<{ value: string }>) {
  last.value = e.detail.value;
}
</script>

<template>
  <div data-mg="menu" @mg:select="onMenu">
    <button class="mg-btn" type="button" data-menu-trigger aria-haspopup="menu">
      Действия <MgIcon name="chevron-down" />
    </button>
    <div class="mg-menu mg-glass-3" popover>
      <button class="mg-menu-item" role="menuitem" data-value="edit">Редактировать</button>
      <button class="mg-menu-item" role="menuitem" data-value="copy">Дублировать</button>
    </div>
  </div>
  <output>{{ last }}</output>
</template>`;

const VUE_SELECT = `<script setup lang="ts">
import { ref } from 'vue';
import type { MgSelectOption } from '@/kit/vue3';

const area = ref<string | number | null>(null);
const areas: MgSelectOption[] = [
  { value: 'asm', label: 'Сборка' },
  { value: 'weld', label: 'Сварка' },
  { value: 'paint', label: 'Покраска', disabled: true },
];
</script>

<template>
  <div class="mg-field">
    <label class="mg-label" for="area">Участок</label>
    <MgSelect id="area" v-model="area" :options="areas" placeholder="Выберите участок" searchable />
  </div>
</template>`;

const VUE_STEPPER = `<div class="mg-stepper" data-mg="stepper">
  <button class="mg-btn mg-btn--icon" type="button" data-step="-1" aria-label="Уменьшить"><MgIcon name="minus" /></button>
  <input v-model.number="qty" class="mg-input" type="number" min="0" max="999" />
  <button class="mg-btn mg-btn--icon" type="button" data-step="1" aria-label="Увеличить"><MgIcon name="plus" /></button>
</div>`;

const VUE_TABS = `<div data-mg="tabs">
  <div class="mg-tabs" role="tablist" aria-label="Оборудование">
    <button role="tab" aria-controls="tab-state" aria-selected="true">Состояние</button>
    <button role="tab" aria-controls="tab-history">История</button>
  </div>
  <div id="tab-state">Давление в норме.</div>
  <div id="tab-history" hidden>3 остановки за месяц.</div>
</div>`;

const VUE_DIALOG = `<script setup lang="ts">
import { ref } from 'vue';

const dlg = ref<HTMLDialogElement | null>(null);
</script>

<template>
  <button class="mg-btn" @click="dlg?.showModal()">Открыть</button>

  <dialog ref="dlg" class="mg-dialog mg-glass-3" data-size="sm" aria-labelledby="t">
    <div class="mg-dialog__head"><h2 id="t" class="mg-dialog__title">Подтвердите действие</h2></div>
    <div class="mg-dialog__foot">
      <button class="mg-btn" @click="dlg?.close()">Отмена</button>
    </div>
  </dialog>
</template>`;

const VUE_TOAST = `<script setup lang="ts">
import { useToast } from '@/kit/vue3';

const { toast } = useToast();

async function save() {
  await fetch('/api/requests', { method: 'POST' });
  void toast({ title: 'Заявка создана', description: 'Назначена бригаде Б', tone: 'ok' });
}
</script>

<template>
  <button class="mg-btn mg-btn--primary" @click="save">Создать</button>
</template>`;

D.add({
  id: 'vue-usage', type: 'doc', group: 'Начало работы', title: 'Компоненты во Vue', order: 14.6,
  keywords: 'vue v-model mgselect mg:select stepper tabs menu dialog toast v-if v-for dynamic init directive',
  render() {
    return `
    ${head('Компоненты во Vue', 'Как переносить разметку из документации в шаблон Vue, какие компоненты нужны с кодом и как получать из них значения. Примеры для Vue 3; во Vue 2 отличия отмечены.')}
    <div class="dx-prose">
      ${H2('dva-vida', 'Два вида компонентов')}
      ${table(['Вид', 'Примеры', 'Как использовать'], [
        ['Только CSS', 'Кнопка, бейдж, карточка, поле ввода, переключатель, чекбокс, прогресс, скелетон, алерт, таймлайн, спиннер, разделитель, шапка, нижнее меню', 'Классы <code>mg-*</code> и атрибуты прямо в шаблоне. Плагин не нужен.'],
        ['С поведением', 'Вкладки, аккордеон, меню, поповер, ползунок, числовой ввод, таблица, диалог, подсказка, боковое меню, текстовая область со счётчиком', 'Та же разметка с атрибутом <code>data-mg</code>. Нужен плагин: он загружает поведение и следит за новыми элементами.'],
        ['Нужна обёртка', 'Выпадающий список', 'Компонент <code>MgSelect</code> с <code>v-model</code>: нативный <code>&lt;select&gt;</code> кит переносит в свою разметку, и Vue его не отслеживает.'],
      ])}

      ${H2('iz-html', 'Из HTML в шаблон Vue')}
      ${table(['В HTML', 'Во Vue', 'Комментарий'], [
        ['<code>class</code>, <code>for</code>, <code>aria-*</code>, <code>role</code>, <code>data-*</code>', 'Те же', 'Переносятся как есть, <code>htmlFor</code> не нужен.'],
        ['<code>style="gap:8px"</code>', '<code>style="gap:8px"</code> или <code>:style="{ gap: &#39;8px&#39; }"</code>', 'Строка работает, привязка принимает объект.'],
        ['<code>value="8"</code> на <code>input</code>', '<code>v-model="qty"</code> или <code>v-model.number</code>', 'Число приводится модификатором <code>.number</code>.'],
        ['<code>hidden</code> на панели вкладок', '<code>hidden</code>', 'Атрибут остаётся статическим: переключением занимается кит.'],
        ['<code>&lt;svg class="mg-ic"&gt;&lt;use …&gt;</code>', '<code>&lt;MgIcon name="plus" /&gt;</code>', 'Компонент из кита. Нужен один <code>&lt;MgSprite /&gt;</code> в корне.'],
        ['Логотип', '<code>&lt;MgLogo variant="mark" :height="24" /&gt;</code>', 'Пять вариантов, подпись через <code>title</code>.'],
        ['<code>aria-pressed="false"</code> (Vue 2)', '<code>:aria-pressed="x ? &#39;true&#39; : &#39;false&#39;"</code>', 'Vue 2 удаляет атрибут при <code>false</code>. Во Vue 3 булево значение подходит.'],
      ])}

      ${H2('select', 'Выпадающий список')}
      <p>В отличие от React, нативный <code>&lt;select&gt;</code> во Vue использовать с китом не стоит: кит переносит его внутрь своей обёртки, а Vue позже пересобирает элементы и теряет с ним связь. <code>MgSelect</code> создаёт список сам, отдаёт значение через <code>v-model</code> и перерисовывается, когда меняются варианты или значение из кода:</p>
      ${code(VUE_SELECT, 'vue', 'src/components/AreaField.vue')}
      ${table(['Свойство', 'Описание'], [
        ['<code>v-model</code>', 'Значение варианта или <code>null</code>, если ничего не выбрано.'],
        ['<code>options</code>', 'Массив <code>{ value, label, disabled? }</code>. Можно менять после монтирования.'],
        ['<code>placeholder</code>', 'Текст пустого значения.'],
        ['<code>searchable</code>, <code>search-placeholder</code>', 'Строка поиска в списке.'],
        ['<code>disabled</code>, <code>id</code>', 'Состояние и <code>id</code> кнопки: к нему привязывается <code>&lt;label for&gt;</code>.'],
        ['<code>@change</code>', 'Приходит вместе с <code>update:modelValue</code> (во Vue 2: <code>input</code>).'],
      ])}
      <p>Во Vue 2 используйте <code>&lt;mg-select v-model="area" :options="areas" /&gt;</code>: модель привязана к <code>value</code> и событию <code>input</code>.</p>

      ${H2('stepper', 'Числовой ввод')}
      <p>Кнопки «минус» и «плюс» меняют значение скриптом кита и отправляют обычные события <code>input</code> и <code>change</code>, поэтому <code>v-model</code> на поле работает без обёрток:</p>
      ${code(VUE_STEPPER, 'vue')}

      ${H2('tabs', 'Вкладки')}
      <p>Переключением панелей занимается кит, активную вкладку во Vue хранить не нужно. Панели находятся по <code>aria-controls</code>, <code>id</code> должны быть уникальны. Номер активной вкладки приходит в <code>mg:change</code>:</p>
      ${code(VUE_TABS, 'vue')}

      ${H2('menu', 'Меню действий')}
      <p>Меню открывается в верхнем слое страницы, его не обрезают контейнеры с <code>overflow</code>. Выбранный пункт приходит событием <code>mg:select</code>. Запись <code>@mg:select</code> работает в Vue 3, 2.7 и 2.6:</p>
      ${code(VUE_MENU, 'vue', 'src/components/ActionsMenu.vue')}
      ${note('warn', 'Событие всплывает', '<code>mg:select</code> поднимается до <code>document</code>. Слушатель на корне меню получает события только своего меню, а вот <code>document.addEventListener</code> получит все. Вешайте <code>@mg:select</code> на контейнер.')}

      ${H2('dialog', 'Диалог')}
      <p>Диалог это нативный <code>&lt;dialog&gt;</code>. Без кода он открывается атрибутом <code>data-mg-open="#id"</code> на кнопке и закрывается <code>data-mg-close</code>. Из кода берите ссылку на элемент и нативные методы:</p>
      ${code(VUE_DIALOG, 'vue', 'src/components/ConfirmButton.vue')}

      ${H2('toast', 'Уведомления')}
      <p>Из кода, когда это результат запроса. Composable <code>useToast</code> или функция <code>toast</code> из <code>@/kit/vue3</code>:</p>
      ${code(VUE_TOAST, 'vue', 'src/components/CreateRequest.vue')}
      <p>Из разметки работает атрибут <code>data-mg-toast</code> с JSON, а <code>toastAttr({ title: '…' })</code> собирает значение с проверкой типов: <code>&lt;button :data-mg-toast="toastAttr({ title: 'Скопировано', tone: 'info' })"&gt;</code>.</p>

      ${H2('dinamika', 'Условный рендер и списки')}
      <p>Поведение подключается ко всем <code>[data-mg]</code> на странице, в том числе добавленным позже: плагин следит за изменениями DOM. Три правила:</p>
      <ul class="dx-list">
        <li>Условно показывайте <strong>контейнер целиком</strong> (поле, меню, вкладки) через <code>v-if</code>, а не отдельные его части.</li>
        <li>Не рендерите <code>v-for</code> внутри компонента, которым управляет кит: пункты уже открытого меню, строки таблицы с сортировкой. Если список меняется, ставьте <code>:key</code> на контейнер целиком, чтобы Vue пересоздал его, а кит подключился заново.</li>
        <li>Если слежение за DOM не нужно, подключите плагин с <code>{ autoInit: false }</code> и вызывайте <code>(await loadMG()).init(rootElement)</code> для нужных блоков.</li>
      </ul>

      ${H2('plotnost', 'Плотность и тема')}
      <p>Тема и плотность меняются одним атрибутом на <code>&lt;html&gt;</code>. Во Vue удобнее composables: <code>useTheme()</code> и <code>useDensity()</code> (Vue 3 и 2.7), <code>this.$mg</code> (все версии).</p>
    </div>`;
  },
});
