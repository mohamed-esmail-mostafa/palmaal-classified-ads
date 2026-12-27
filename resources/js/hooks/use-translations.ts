import React from 'react'
import { useTranslation } from 'react-i18next';

export default function useTranslations() {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.resolvedLanguage || i18n.language;
    const isArabic = currentLanguage === 'ar';
    const { t: tCommon } = useTranslation("common")
    const { t: tAuth } = useTranslation("auth")
    return {
        t, 
        i18n, 
        isArabic,
        tCommon,
        tAuth
    }
}
