// src/i18n.js
import { createI18n } from 'vue-i18n';
import en from './locales/en';
import fr from './locales/fr';
import ar from './locales/ar';

const messages = {
  en,
  fr,
  ar
};

const i18n = createI18n({
  locale: 'fr', // default locale
  fallbackLocale: 'en', // fallback language
  messages, // set locale messages
});

export default i18n;
