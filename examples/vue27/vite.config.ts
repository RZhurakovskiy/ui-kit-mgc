import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';

export default defineConfig({
  plugins: [vue()],
  // шрифты кита лежат в public/fonts; в своём проекте скопируйте папку к себе
  publicDir: '../../public',
  resolve: {
    // кит лежит вне проекта: vue ищем в node_modules примера
    dedupe: ['vue'],
    alias: {
      // в своём проекте кит лежит в src/kit, и этот алиас не нужен
      '@/kit': fileURLToPath(new URL('../../src/kit', import.meta.url)),
    },
  },
  server: { fs: { allow: ['../..'] } },
});
