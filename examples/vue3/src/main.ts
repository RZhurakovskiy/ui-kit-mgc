import { createApp } from 'vue';
import { MGPlugin } from '@/kit/vue3';
import '@/kit/styles/index.css';
import App from './App.vue';

createApp(App).use(MGPlugin).mount('#app');
