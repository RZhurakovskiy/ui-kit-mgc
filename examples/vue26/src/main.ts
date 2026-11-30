import Vue from 'vue';
import VueCompositionAPI from '@vue/composition-api';
import { MGPlugin } from '@/kit/vue26';
import '@/kit/styles/index.css';
import App from './App.vue';

// Composition API в Vue 2.6 нужен только для composables из kit/vue26/composition
Vue.use(VueCompositionAPI);
Vue.use(MGPlugin);

new Vue({ render: (h) => h(App) }).$mount('#app');
