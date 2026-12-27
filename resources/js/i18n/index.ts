import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from './locales/en.json'
import ar from './locales/ar.json'
// Arabic Files
import arCommon from './locales/ar/common.json'
import arAuth from './locales/ar/auth.json'
import arPlaces from './locales/ar/places.json'
import arCategories from './locales/ar/categories.json'

// English Files
import enCommon from './locales/en/common.json'
import enAuth from './locales/en/auth.json'
import enPlaces from './locales/en/places.json'
import enCategories from './locales/en/categories.json'


i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { 
        common: enCommon,
        auth:enAuth,
        places:enPlaces,
        categories:enCategories
      },
      ar: { 
        common: arCommon,
        auth:arAuth,
        places:arPlaces,
        categories:arCategories
      },
    },
    lng: 'ar',
    fallbackLng: 'ar',
    defaultNS: 'common',
        ns: [
          'common',
          'auth',
          'places',
          'categories'
        ],
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
