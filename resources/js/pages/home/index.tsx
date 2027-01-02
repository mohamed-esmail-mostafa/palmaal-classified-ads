import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import useAds from '@/hooks/ads/use-ads';
import useCategories from '@/hooks/categories/use-categories';
import usePlaces from '@/hooks/places/use-places';
import useTranslations from '@/hooks/use-translations';
import HomeAdDetailDialog from './components/home-ad-detail-dialog';
import HomeAdsSection from './components/home-ads-section';
import HomeBanners from './components/home-banners';
import HomeBottomNav from './components/home-bottom-nav';
import HomeCategoriesSection from './components/home-categories-section';
import HomeFooter from './components/home-footer';
import HomeGuestCta from './components/home-guest-cta';
import HomeHeader from './components/home-header';
import HomePlacesSection from './components/home-places-section';
import {
    buildCategoryLookup,
    collectCategorySubtreeIds,
    type HomeAd,
    type HomeAdTypeFilter,
    type HomeCategory,
    type HomePlace,
} from './components/home-types';
import PWAinstallBtn from '@/components/pwa-install-btn';

export default function HomePage() {
    const { isArabic, tHome } = useTranslations();
    const { ads, adsIsLoading, adsIsError, adsRefetch } = useAds();
   
   
    return (
        <div
            dir={isArabic ? 'rtl' : 'ltr'}
            className="flex min-h-screen flex-col bg-gray-50/70 dark:bg-gray-950"
        >
            <Head title={tHome('brand_name')} />
            <HomeHeader />
            <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-6 sm:px-6 sm:py-8">
                <HomeBanners />
                <HomePlacesSection />
                <HomeCategoriesSection />
                <HomeGuestCta />

                <HomeAdsSection
                    
                />
            </main>

            <HomeFooter
               
            />

            <HomeBottomNav />
            <PWAinstallBtn />

            {/* <HomeAdDetailDialog
                ad={activeAd}
                category={
                    activeAd?.category_id
                        ? categoryLookup.get(activeAd.category_id)
                        : undefined
                }
                place={
                    activeAd?.place_id
                        ? placeLookup.get(activeAd.place_id)
                        : undefined
                }
                onOpenChange={(open) => {
                    if (!open) {
                        setActiveAd(null);
                    }
                }}
            /> */}
        </div>
    );
}
