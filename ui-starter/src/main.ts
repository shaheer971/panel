import 'vue-sonner/style.css';
import '@/styles/fonts.css';
import '@/styles/app.css';
import { createApp } from 'vue';
import App from '@/App.vue';
import { i18n } from '@/lib/i18n';
import { router } from '@/router';

createApp(App).use(router).use(i18n).mount('#app');
