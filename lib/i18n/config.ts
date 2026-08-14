import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enCommon from './locales/en/common.json';
import itCommon from './locales/it/common.json';

const resources = {
  en: {
    common: enCommon,
  },
  it: {
    common: itCommon,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common'],
    detection: {
      order: ['cookie', 'navigator'],
      caches: ['cookie'],
      lookupCookie: 'i18next',
      cookieMinutes: 525600, // 1 year in minutes
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
