import { Head } from '@inertiajs/react';
import { useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { removeAdFromFav } from '@/actions/App/Http/Controllers/api/FavoriteController';
import useCategories from '@/hooks/categories/use-categories';
import useFavorites from '@/hooks/favorites/use-favorites';
import usePlaces from '@/hooks/places/use-places';
import useTranslations from '@/hooks/use-translations';
import PublicLayout from '@/layouts/public-layout';
import { getDeviceId } from '@/lib/device-id';
import HomeAdDetailDialog from '@/pages/home/components/home-ad-detail-dialog';
import {
    buildCategoryLookup,
    type HomeAd,
    type HomeCategory,
    type HomePlace,
} from '@/pages/home/components/home-types';
import FavoriteCollection from './components/favorite-collection';
import FavoriteHeader from './components/favorite-header';
import { FavoriteError, FavoriteSkeleton } from './components/favorite-states';
import FavoriteToolbar from './components/favorite-toolbar';
import type {
    FavoriteAdTypeFilter,
    FavoriteItem,
    FavoriteViewMode,
    PaginatedFavorites,
} from './components/favorite-types';

export default function FavoritePage() {
    const { isArabic, tFavorites } = useTranslations();
    const queryClient = useQueryClient();

    const [page, setPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<FavoriteAdTypeFilter>('all');
    const [viewMode, setViewMode] = useState<FavoriteViewMode>('grid');
    const [activeAd, setActiveAd] = useState<HomeAd | null>(null);
    const [removingAdIds, setRemovingAdIds] = useState<Set<number>>(
        () => new Set(),
    );

    const {
        favorites,
        favoritesIsError,
        favoritesIsLoading,
        favoritesIsFetching,
        favoritesRefetch,
    } = useFavorites(page);

    const { categories } = useCategories();
    const { places } = usePlaces();

    const paginated = favorites as PaginatedFavorites | undefined;

    const favoriteItems: FavoriteItem[] = useMemo(
        () => (Array.isArray(paginated?.data) ? paginated.data : []),
        [paginated],
    );

    const categoryList: HomeCategory[] = useMemo(
        () => (Array.isArray(categories) ? categories : []),
        [categories],
    );

    const placeList: HomePlace[] = useMemo(
        () => (Array.isArray(places) ? places : []),
        [places],
    );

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

    const filteredFavorites = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return favoriteItems.filter((item) => {
            const ad = item.ad;

            if (typeFilter !== 'all') {
                if (!ad || ad.type !== typeFilter) {
                    return false;
                }
            }

            if (!query) {
                return true;
            }

            if (!ad) {
                return false;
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
    }, [favoriteItems, typeFilter, searchQuery, categoryLookup, placeLookup]);

    const hasActiveFilters = searchQuery.trim() !== '' || typeFilter !== 'all';

    const totalCount = paginated?.total ?? favoriteItems.length;
    const currentPage = paginated?.current_page ?? page;
    const lastPage = paginated?.last_page ?? 1;

    const handleResetFilters = () => {
        setSearchQuery('');
        setTypeFilter('all');
    };

    const handleRemoveFavorite = async (adId: number) => {
        if (removingAdIds.has(adId)) {
            return;
        }

        setRemovingAdIds((prev) => {
            const next = new Set(prev);
            next.add(adId);
            return next;
        });

        try {
            await axios.delete(removeAdFromFav.url(adId), {
                headers: {
                    'X-Device-Id': getDeviceId(),
                },
            });

            if (activeAd?.id === adId) {
                setActiveAd(null);
            }

            if (favoriteItems.length === 1 && currentPage > 1) {
                setPage(currentPage - 1);
            }

            await queryClient.invalidateQueries({ queryKey: ['favorites'] });
            toast.success(tFavorites('removed_success'));
        } catch {
            toast.error(tFavorites('remove_error'));
        } finally {
            setRemovingAdIds((prev) => {
                const next = new Set(prev);
                next.delete(adId);
                return next;
            });
        }
    };

    return (
        <PublicLayout>
            <Head title={tFavorites('page_title')} />

            <main
                dir={isArabic ? 'rtl' : 'ltr'}
                className="min-h-[calc(100vh-4rem)] bg-muted/30 pb-24 md:pb-12"
            >
                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                    {favoritesIsLoading ? (
                        <FavoriteSkeleton viewMode={viewMode} />
                    ) : favoritesIsError ? (
                        <div className="py-12">
                            <FavoriteError
                                onRetry={() => {
                                    void favoritesRefetch();
                                }}
                            />
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <FavoriteHeader
                                totalCount={totalCount}
                                isFetching={favoritesIsFetching}
                                onRefresh={() => {
                                    void favoritesRefetch();
                                }}
                            />

                            {totalCount > 0 && (
                                <FavoriteToolbar
                                    totalCount={favoriteItems.length}
                                    filteredCount={filteredFavorites.length}
                                    searchQuery={searchQuery}
                                    onSearchChange={setSearchQuery}
                                    typeFilter={typeFilter}
                                    onTypeFilterChange={setTypeFilter}
                                    viewMode={viewMode}
                                    onViewModeChange={setViewMode}
                                />
                            )}

                            <FavoriteCollection
                                items={filteredFavorites}
                                viewMode={viewMode}
                                categoryLookup={categoryLookup}
                                placeLookup={placeLookup}
                                removingAdIds={removingAdIds}
                                hasActiveFilters={hasActiveFilters}
                                onResetFilters={handleResetFilters}
                                onSelectAd={setActiveAd}
                                onRemove={(adId) => {
                                    void handleRemoveFavorite(adId);
                                }}
                                currentPage={currentPage}
                                lastPage={lastPage}
                                onPageChange={setPage}
                            />
                        </div>
                    )}
                </div>
            </main>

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
        </PublicLayout>
    );
}
