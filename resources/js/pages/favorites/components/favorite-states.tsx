import { Link } from '@inertiajs/react';
import {
    AlertTriangle,
    Bookmark,
    Compass,
    RefreshCw,
    SearchX,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { home } from '@/routes';
import type { FavoriteViewMode } from './favorite-types';

interface FavoriteSkeletonProps {
    viewMode?: FavoriteViewMode;
}

export function FavoriteSkeleton({ viewMode = 'grid' }: FavoriteSkeletonProps) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-40 w-full rounded-3xl" />
            <Skeleton className="h-20 w-full rounded-2xl" />

            {viewMode === 'list' ? (
                <div className="space-y-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-48 w-full rounded-2xl"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-80 w-full rounded-2xl"
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

interface FavoriteErrorProps {
    onRetry: () => void;
}

export function FavoriteError({ onRetry }: FavoriteErrorProps) {
    const { tFavorites } = useTranslations();

    return (
        <div className="mx-auto max-w-lg rounded-3xl border border-destructive/25 bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <AlertTriangle className="size-7" />
            </div>

            <h2 className="text-xl font-bold text-foreground">
                {tFavorites('load_error_title')}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {tFavorites('load_error_description')}
            </p>

            <Button type="button" onClick={onRetry} className="mt-6 gap-2">
                <RefreshCw className="size-4" />
                <span>{tFavorites('retry')}</span>
            </Button>
        </div>
    );
}

interface FavoriteEmptyProps {
    hasActiveFilters: boolean;
    onResetFilters: () => void;
}

export function FavoriteEmpty({
    hasActiveFilters,
    onResetFilters,
}: FavoriteEmptyProps) {
    const { tFavorites } = useTranslations();

    return (
        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-xs">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {hasActiveFilters ? (
                    <SearchX className="size-7" />
                ) : (
                    <Bookmark className="size-7" />
                )}
            </div>

            <h3 className="text-lg font-bold text-foreground">
                {hasActiveFilters
                    ? tFavorites('no_results_title')
                    : tFavorites('empty_title')}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {hasActiveFilters
                    ? tFavorites('no_results_description')
                    : tFavorites('empty_description')}
            </p>

            {hasActiveFilters ? (
                <Button
                    type="button"
                    variant="outline"
                    onClick={onResetFilters}
                    className="mt-6"
                >
                    {tFavorites('reset_filters')}
                </Button>
            ) : (
                <Button asChild className="mt-6 gap-2">
                    <Link href={home()} prefetch>
                        <Compass className="size-4" />
                        <span>{tFavorites('browse_marketplace')}</span>
                    </Link>
                </Button>
            )}
        </div>
    );
}
