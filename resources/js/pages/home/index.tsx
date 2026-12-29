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
import useSettings from '@/hooks/settings/use-settings';
import PWAinstallBtn from '@/components/pwa-install-btn';

export default function HomePage() {
    const { isArabic, tHome } = useTranslations();


    const { ads, adsIsLoading, adsIsError, adsRefetch } = useAds();
    const {
        categories,
        categoriesLoading,
        categoriesIsError,
        categoriesRefetch,
    } = useCategories();
    const { places, placesLoading, placesIsError, placesRefetch } = usePlaces();

    const adList: HomeAd[] = useMemo(
        () => (Array.isArray(ads) ? ads : []),
        [ads],
    );
    const categoryList: HomeCategory[] = useMemo(
        () => (Array.isArray(categories) ? categories : []),
        [categories],
    );
    const placeList: HomePlace[] = useMemo(
        () => (Array.isArray(places) ? places : []),
        [places],
    );

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
        null,
    );
    const [selectedPlaceId, setSelectedPlaceId] = useState<number | null>(null);
    const [adTypeFilter, setAdTypeFilter] = useState<HomeAdTypeFilter>('all');
    const [activeAd, setActiveAd] = useState<HomeAd | null>(null);

    const categoryLookup = useMemo(
        () => buildCategoryLookup(categoryList),
        [categoryList],
    );

    const placeLookup = useMemo(() => {
        const map = new Map<number, HomePlace>();
        for (const place of placeList) {
            map.set(place.id, place);
        }
        return map;
    }, [placeList]);

    const selectedCategoryIds = useMemo(() => {
        if (selectedCategoryId === null) {
            return null;
        }

        const target = categoryLookup.get(selectedCategoryId);
        if (!target) {
            return new Set<number>([selectedCategoryId]);
        }

        return collectCategorySubtreeIds(target);
    }, [selectedCategoryId, categoryLookup]);

    const filteredAds = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return adList.filter((ad) => {
            if (
                selectedCategoryIds !== null &&
                (!ad.category_id || !selectedCategoryIds.has(ad.category_id))
            ) {
                return false;
            }

            if (selectedPlaceId !== null && ad.place_id !== selectedPlaceId) {
                return false;
            }

            if (adTypeFilter !== 'all' && ad.type !== adTypeFilter) {
                return false;
            }

            if (!query) {
                return true;
            }

            const category = ad.category_id
                ? categoryLookup.get(ad.category_id)
                : undefined;
            const place = ad.place_id
                ? placeLookup.get(ad.place_id)
                : undefined;

            return [
                ad.title,
                ad.description,
                ad.reference_number,
                ad.name,
                category?.title_en,
                category?.title_ar,
                place?.name_en,
                place?.name_ar,
            ].some((value) => value?.toLowerCase().includes(query));
        });
    }, [
        adList,
        selectedCategoryIds,
        selectedPlaceId,
        adTypeFilter,
        searchQuery,
        categoryLookup,
        placeLookup,
    ]);

    const featuredAds = useMemo(
        () => filteredAds.filter((ad) => ad.featured || ad.type === 'paid'),
        [filteredAds],
    );

    const hasActiveFilters =
        searchQuery.trim() !== '' ||
        selectedCategoryId !== null ||
        selectedPlaceId !== null ||
        adTypeFilter !== 'all';

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedCategoryId(null);
        setSelectedPlaceId(null);
        setAdTypeFilter('all');
    };

    return (
        <div
            dir={isArabic ? 'rtl' : 'ltr'}
            className="flex min-h-screen flex-col bg-gray-50/70 dark:bg-gray-950"
        >
            <Head title={tHome('brand_name')} />

            <HomeHeader
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <main className="mx-auto w-full max-w-7xl flex-1 space-y-10 px-4 py-6 sm:px-6 sm:py-8">
                <HomeBanners />

                <HomePlacesSection
                    places={placeList}
                    isLoading={placesLoading}
                    isError={placesIsError}
                    onRetry={() => {
                        void placesRefetch();
                    }}
                    selectedPlaceId={selectedPlaceId}
                    onSelectPlace={setSelectedPlaceId}
                />

                <HomeCategoriesSection
                    categories={categoryList}
                    isLoading={categoriesLoading}
                    isError={categoriesIsError}
                    onRetry={() => {
                        void categoriesRefetch();
                    }}
                    selectedCategoryId={selectedCategoryId}
                    onSelectCategory={setSelectedCategoryId}
                />

                <HomeGuestCta />

                <HomeAdsSection
                    ads={filteredAds}
                    featuredAds={featuredAds}
                    isLoading={adsIsLoading}
                    isError={adsIsError}
                    onRetry={() => {
                        void adsRefetch();
                    }}
                    categoryLookup={categoryLookup}
                    placeLookup={placeLookup}
                    adTypeFilter={adTypeFilter}
                    onAdTypeFilterChange={setAdTypeFilter}
                    hasActiveFilters={hasActiveFilters}
                    onResetFilters={resetFilters}
                    onSelectAd={setActiveAd}
                />
            </main>

            <HomeFooter
                categories={categoryList}
                onSelectCategory={(id) => setSelectedCategoryId(id)}
            />

            <HomeBottomNav />
            <PWAinstallBtn />

            <HomeAdDetailDialog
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
            />
        </div>
    );
}
