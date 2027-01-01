import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import type {
    HomeAd,
    HomeCategory,
    HomePlace,
} from '@/pages/home/components/home-types';
import FavoriteAdCard from './favorite-ad-card';
import { FavoriteEmpty } from './favorite-states';
import type { FavoriteItem, FavoriteViewMode } from './favorite-types';

interface FavoriteCollectionProps {
    items: FavoriteItem[];
    viewMode: FavoriteViewMode;
    categoryLookup: Map<number, HomeCategory>;
    placeLookup: Map<number, HomePlace>;
    removingAdIds: Set<number>;
    hasActiveFilters: boolean;
    onResetFilters: () => void;
    onSelectAd: (ad: HomeAd) => void;
    onRemove: (adId: number) => void;
    currentPage: number;
    lastPage: number;
    onPageChange: (page: number) => void;
}

export default function FavoriteCollection({
    items,
    viewMode,
    categoryLookup,
    placeLookup,
    removingAdIds,
    hasActiveFilters,
    onResetFilters,
    onSelectAd,
    onRemove,
    currentPage,
    lastPage,
    onPageChange,
}: FavoriteCollectionProps) {
    const { isArabic, tFavorites } = useTranslations();

    if (items.length === 0) {
        return (
            <FavoriteEmpty
                hasActiveFilters={hasActiveFilters}
                onResetFilters={onResetFilters}
            />
        );
    }

    return (
        <div className="space-y-6">
            <div
                className={
                    viewMode === 'list'
                        ? 'space-y-4'
                        : 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
                }
            >
                {items.map((item) => (
                    <FavoriteAdCard
                        key={item.id}
                        favorite={item}
                        category={
                            item.ad?.category_id
                                ? categoryLookup.get(item.ad.category_id)
                                : undefined
                        }
                        place={
                            item.ad?.place_id
                                ? placeLookup.get(item.ad.place_id)
                                : undefined
                        }
                        viewMode={viewMode}
                        isRemoving={removingAdIds.has(item.ad_id)}
                        onSelectAd={onSelectAd}
                        onRemove={onRemove}
                    />
                ))}
            </div>

            {lastPage > 1 && (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-xs">
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={currentPage <= 1}
                        onClick={() => onPageChange(currentPage - 1)}
                        className="gap-1.5"
                    >
                        {isArabic ? (
                            <ChevronRight className="size-4" />
                        ) : (
                            <ChevronLeft className="size-4" />
                        )}
                        <span>{tFavorites('previous_page')}</span>
                    </Button>

                    <span className="text-xs font-medium text-muted-foreground tabular-nums sm:text-sm">
                        {tFavorites('page_of', {
                            current: currentPage,
                            total: lastPage,
                        })}
                    </span>

                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={currentPage >= lastPage}
                        onClick={() => onPageChange(currentPage + 1)}
                        className="gap-1.5"
                    >
                        <span>{tFavorites('next_page')}</span>
                        {isArabic ? (
                            <ChevronLeft className="size-4" />
                        ) : (
                            <ChevronRight className="size-4" />
                        )}
                    </Button>
                </div>
            )}
        </div>
    );
}
