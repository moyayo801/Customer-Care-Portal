import { createApp, watch } from 'vue';
import App from './App.vue';
import '../src/assets/main.css';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import '@mdi/font/css/materialdesignicons.css';
import '@fortawesome/fontawesome-free/css/all.css';
import i18n from './i18n';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import router from './router';
import store from './store';
import axiosInstance from './plugins/axios';
import toast from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import { install } from "vue3-recaptcha-v2";

const vuetify = createVuetify({
  components,
  directives,
});

const app = createApp(App);

app.use(install, {
  sitekey: "6Le1H48qAAAAAAMaRP54CbjeT_qKF9g8vLmLTSWE",//plesk
  //sitekey:"6LeHwoMqAAAAAKs40ynqDYdNQkW8Rc5zJFbCMXuW",
  cnDomains: false,
})
app.use(router);
app.use(i18n);
app.use(vuetify);
app.use(store);
app.config.globalProperties.$http = axiosInstance;
app.component('ToastContainer', toast);

app.mount('#app');

