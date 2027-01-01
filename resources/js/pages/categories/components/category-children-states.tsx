import { Link } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowRight,
    Grid2X2,
    RefreshCw,
    SearchX,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import type { CategoryViewMode } from '@/types/category';

interface CategoryChildrenSkeletonProps {
    viewMode?: CategoryViewMode;
}

export function CategoryChildrenSkeleton({
    viewMode = 'list',
}: CategoryChildrenSkeletonProps) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-5 w-44 rounded-md" />
            <Skeleton className="h-44 w-full rounded-3xl" />
            <Skeleton className="h-28 w-full rounded-2xl" />

            {viewMode === 'list' ? (
                <div className="space-y-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-28 w-full rounded-2xl"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-60 w-full rounded-2xl"
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

interface CategoryChildrenErrorProps {
    onRetry: () => void;
}

export function CategoryChildrenError({ onRetry }: CategoryChildrenErrorProps) {
    const { tCategories } = useTranslations();

    return (
        <div className="mx-auto max-w-lg rounded-3xl border border-destructive/25 bg-card p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                <AlertTriangle className="size-7" />
            </div>

            <h2 className="text-xl font-bold text-foreground">
                {tCategories('load_error_title')}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {tCategories('load_error_description')}
            </p>

            <Button type="button" onClick={onRetry} className="mt-6 gap-2">
                <RefreshCw className="size-4" />
                <span>{tCategories('retry')}</span>
            </Button>
        </div>
    );
}

interface CategoryChildrenEmptyProps {
    hasSearchQuery: boolean;
    onClearSearch: () => void;
}

export function CategoryChildrenEmpty({
    hasSearchQuery,
    onClearSearch,
}: CategoryChildrenEmptyProps) {
    const { isArabic, tCategories } = useTranslations();

    return (
        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-xs">
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                {hasSearchQuery ? (
                    <SearchX className="size-7" />
                ) : (
                    <Grid2X2 className="size-7" />
                )}
            </div>

            <h3 className="text-lg font-bold text-foreground">
                {hasSearchQuery
                    ? tCategories('no_matching_children_title')
                    : tCategories('empty_children_title')}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                {hasSearchQuery
                    ? tCategories('no_matching_children_description')
                    : tCategories('empty_children_description')}
            </p>

            {hasSearchQuery ? (
                <Button
                    type="button"
                    variant="outline"
                    onClick={onClearSearch}
                    className="mt-6"
                >
                    {tCategories('clear_search')}
                </Button>
            ) : (
                <Button asChild className="mt-6 gap-2">
                    <Link href={home()} prefetch>
                        <span>{tCategories('back_to_home')}</span>
                        <ArrowRight
                            className={cn('size-4', isArabic && 'rotate-180')}
                        />
                    </Link>
                </Button>
            )}
        </div>
    );
}
