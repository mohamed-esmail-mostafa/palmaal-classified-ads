import { Link } from '@inertiajs/react';
import { AlertTriangle, Home, RefreshCw, SearchX } from 'lucide-react';
import AdCard from '@/components/ad-card/ad-card';
import AdsLoading from '@/components/ad-card/ads-loading';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import { home } from '@/routes';
import type { Ad } from '@/types/ad';

interface SearchResultsProps {
    items: Ad[];
    search: string;
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
    onResetFilters: () => void;
    hasActiveFilters: boolean;
}

export default function SearchResults({
    items,
    search,
    isLoading,
    isError,
    onRetry,
    onResetFilters,
    hasActiveFilters,
}: SearchResultsProps) {
    const { tSearch } = useTranslations();

    if (isLoading) {
        return <AdsLoading />;
    }

    if (isError) {
        return (
            <div className="mx-auto max-w-lg rounded-3xl border border-destructive/25 bg-card p-8 text-center shadow-sm">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                    <AlertTriangle className="size-7" />
                </div>
                <h2 className="text-xl font-bold text-foreground">
                    {tSearch('error_title')}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tSearch('error_description')}
                </p>
                <Button type="button" onClick={onRetry} className="mt-6 gap-2">
                    <RefreshCw className="size-4" />
                    <span>{tSearch('retry')}</span>
                </Button>
            </div>
        );
    }

    if (items.length === 0) {
        const trimmedSearch = search.trim();

        return (
            <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-xs">
                <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <SearchX className="size-7" />
                </div>

                <h2 className="text-lg font-bold text-foreground">
                    {tSearch('empty_title')}
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                    {trimmedSearch
                        ? tSearch('empty_description_with_query', {
                              query: trimmedSearch,
                          })
                        : tSearch('empty_description_default')}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onResetFilters}
                        >
                            {tSearch('reset_filters')}
                        </Button>
                    )}

                    <Button asChild className="gap-2">
                        <Link href={home()} prefetch>
                            <Home className="size-4" />
                            <span>{tSearch('browse_home')}</span>
                        </Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
            ))}
        </div>
    );
}
