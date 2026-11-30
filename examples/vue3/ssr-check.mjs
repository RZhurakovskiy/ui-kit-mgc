/* Проверка серверного рендера: плагин и компоненты кита не должны обращаться к window и document. */
import { createServer } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

const server = await createServer({
  configFile: false,
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [vue()],
  resolve: { dedupe: ['vue'], alias: { '@/kit': fileURLToPath(new URL('../../src/kit', import.meta.url)) } },
  server: { middlewareMode: true, fs: { allow: ['../..'] } },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { createSSRApp } = await import('vue');
  const { renderToString } = await import('vue/server-renderer');
  const { MGPlugin } = await server.ssrLoadModule('/../../src/kit/vue3/index.ts');
  const App = (await server.ssrLoadModule('/src/App.vue')).default;
  const app = createSSRApp(App).use(MGPlugin);
  const html = await renderToString(app);
  const ok = html.includes('mg-logo') && html.includes('#i-plus') && html.includes('Участок');
  console.log(ok ? 'SSR ok, длина разметки: ' + html.length : 'SSR: нет ожидаемой разметки');
  process.exitCode = ok ? 0 : 1;
} catch (e) {
  console.error('SSR упал:', e);
  process.exitCode = 1;
} finally {
  await server.close();
}
