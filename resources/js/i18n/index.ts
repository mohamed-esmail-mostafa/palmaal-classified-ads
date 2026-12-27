import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from './locales/en.json'
import ar from './locales/ar.json'
// Arabic Files
import arCommon from './locales/ar/common.json'
import arAuth from './locales/ar/auth.json'

// English Files
import enCommon from './locales/en/common.json'
import enAuth from './locales/en/auth.json'


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { 
        common: enCommon,
        auth:enAuth 
      },
      ar: { 
        common: arCommon,
        auth:arAuth 
      },
    },
    lng: 'ar',
    fallbackLng: 'ar',
    defaultNS: 'common',
        ns: [
          'common',
          'auth'
        ],
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
