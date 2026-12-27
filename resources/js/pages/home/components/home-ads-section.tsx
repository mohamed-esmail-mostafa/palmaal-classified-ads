import { RefreshCw, SearchX, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import HomeAdCard from './home-ad-card';
import type {
    HomeAd,
    HomeAdTypeFilter,
    HomeCategory,
    HomePlace,
} from './home-types';

interface HomeAdsSectionProps {
    ads: HomeAd[];
    featuredAds: HomeAd[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
    categoryLookup: Map<number, HomeCategory>;
    placeLookup: Map<number, HomePlace>;
    adTypeFilter: HomeAdTypeFilter;
    onAdTypeFilterChange: (filter: HomeAdTypeFilter) => void;
    hasActiveFilters: boolean;
    onResetFilters: () => void;
    onSelectAd: (ad: HomeAd) => void;
}

const AD_TYPE_OPTIONS: HomeAdTypeFilter[] = ['all', 'free', 'paid'];

export default function HomeAdsSection({
    ads,
    featuredAds,
    isLoading,
    isError,
    onRetry,
    categoryLookup,
    placeLookup,
    adTypeFilter,
    onAdTypeFilterChange,
    hasActiveFilters,
    onResetFilters,
    onSelectAd,
}: HomeAdsSectionProps) {
    const { tHome } = useTranslations();

    const getTypeLabel = (filter: HomeAdTypeFilter): string => {
        switch (filter) {
            case 'free':
                return tHome('filter_free');
            case 'paid':
                return tHome('filter_paid');
            default:
                return tHome('filter_all');
        }
    };

    return (
        <div id="ads-section" className="space-y-8">
            {/* Featured Ads Spotlight */}
            {!isLoading && !isError && featuredAds.length > 0 && (
                <section className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                            <Sparkles className="size-4" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold tracking-tight text-foreground">
                                {tHome('featured_ads_title')}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {tHome('featured_ads_subtitle')}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredAds.slice(0, 4).map((ad) => (
                            <HomeAdCard
                                key={`featured-${ad.id}`}
                                ad={ad}
                                category={
                                    ad.category_id
                                        ? categoryLookup.get(ad.category_id)
                                        : undefined
                                }
                                place={
                                    ad.place_id
                                        ? placeLookup.get(ad.place_id)
                                        : undefined
                                }
                                onSelectAd={onSelectAd}
                            />
                        ))}
                    </div>
                </section>
            )}

            {/* Main Ads Grid */}
            <section className="space-y-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-xl font-bold tracking-tight text-foreground">
                            {tHome('ads_title')}
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            {tHome('ads_subtitle')}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-1 rounded-lg border border-gray-200/80 bg-white p-1 dark:border-gray-800 dark:bg-gray-900">
                            {AD_TYPE_OPTIONS.map((option) => (
                                <Button
                                    key={option}
                                    type="button"
                                    size="sm"
                                    variant={
                                        adTypeFilter === option
                                            ? 'default'
                                            : 'ghost'
                                    }
                                    onClick={() => onAdTypeFilterChange(option)}
                                    className="h-7 px-2.5 text-xs"
                                >
                                    {getTypeLabel(option)}
                                </Button>
                            ))}
                        </div>

                        <Badge
                            variant="secondary"
                            className="h-7 px-2.5 text-xs"
                        >
                            {tHome('ads_count', { count: ads.length })}
                        </Badge>

                        {hasActiveFilters && (
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={onResetFilters}
                                className="h-7 px-2.5 text-xs"
                            >
                                {tHome('reset_filters')}
                            </Button>
                        )}
                    </div>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <Skeleton key={index} className="h-80 rounded-xl" />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-4 text-sm text-destructive">
                        <span>{tHome('ads_error')}</span>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={onRetry}
                            className="gap-1.5"
                        >
                            <RefreshCw className="size-3.5" />
                            {tHome('retry')}
                        </Button>
                    </div>
                ) : ads.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center dark:border-gray-800 dark:bg-gray-900">
                        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <SearchX className="size-6" />
                        </div>
                        <h3 className="text-base font-semibold text-foreground">
                            {tHome('empty_ads_title')}
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                            {tHome('empty_ads_description')}
                        </p>
                        {hasActiveFilters && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onResetFilters}
                                className="mt-4"
                            >
                                {tHome('reset_filters')}
                            </Button>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {ads.map((ad) => (
                            <HomeAdCard
                                key={ad.id}
                                ad={ad}
                                category={
                                    ad.category_id
                                        ? categoryLookup.get(ad.category_id)
                                        : undefined
                                }
                                place={
                                    ad.place_id
                                        ? placeLookup.get(ad.place_id)
                                        : undefined
                                }
                                onSelectAd={onSelectAd}
                            />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
