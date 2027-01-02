import React from 'react';
import { useTranslation } from 'react-i18next';

export default function useTranslations() {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.resolvedLanguage || i18n.language;
    const isArabic = currentLanguage === 'ar';
    const { t: tCommon } = useTranslation('common');
    const { t: tAuth } = useTranslation('auth');
    const { t: tPlaces } = useTranslation('places');
    const { t: tCategories } = useTranslation('categories');
    const { t: tAds } = useTranslation('ads');
    const { t: tHome } = useTranslation('home');
    const { t: tBanners } = useTranslation('banners');
    const { t: tFavorites } = useTranslation('favorites');
    const { t: tSearch } = useTranslation('search');
    return {
        t,
        i18n,
        isArabic,
        tCommon,
        tAuth,
        tPlaces,
        tCategories,
        tAds,
        tHome,
        tBanners,
        tFavorites,
        tSearch,
    };
}
