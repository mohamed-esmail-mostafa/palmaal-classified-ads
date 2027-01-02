import { Head } from '@inertiajs/react';
import useTranslations from '@/hooks/use-translations';
import HomeAdsSection from './components/home-ads-section';
import HomeBanners from './components/home-banners';
import HomeBottomNav from './components/home-bottom-nav';
import HomeCategoriesSection from './components/home-categories-section';
import HomeFooter from './components/home-footer';
import HomeGuestCta from './components/home-guest-cta';
import HomeHeader from './components/home-header';
import HomePlacesSection from './components/home-places-section';
import PWAinstallBtn from '@/components/pwa-install-btn';

export default function HomePage() {
    const { isArabic, tHome } = useTranslations();
    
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

            <HomeFooter />
            <HomeBottomNav />
            <PWAinstallBtn />
        </div>
    );
}
