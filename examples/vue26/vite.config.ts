import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
// Vue 2.6 требует старый плагин: @vitejs/plugin-vue2 работает только с Vue 2.7+
import { createVuePlugin } from 'vite-plugin-vue2';

export default defineConfig({
  plugins: [createVuePlugin()],
  // шрифты кита лежат в public/fonts; в своём проекте скопируйте папку к себе
  publicDir: '../../public',
  resolve: {
    // кит лежит вне проекта: vue ищем в node_modules примера
    dedupe: ['vue', '@vue/composition-api'],
    alias: {
      // в своём проекте кит лежит в src/kit, и этот алиас не нужен
      '@/kit': fileURLToPath(new URL('../../src/kit', import.meta.url)),
    },
  },
  server: { fs: { allow: ['../..'] } },
});
