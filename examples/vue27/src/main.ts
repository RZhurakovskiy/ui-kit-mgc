import Vue from 'vue';
import { MGPlugin } from '@/kit/vue27';
import '@/kit/styles/index.css';
import App from './App.vue';

Vue.use(MGPlugin);

new Vue({ render: (h) => h(App) }).$mount('#app');
