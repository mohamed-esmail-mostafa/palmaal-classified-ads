import { Head, router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { SearchPage as searchRoute } from '@/actions/App/Http/Controllers/web/PublicController';
import Loader from '@/components/ui/loader';
import useAds from '@/hooks/ads/use-ads';
import useTranslations from '@/hooks/use-translations';
import PublicLayout from '@/layouts/public-layout';
import type { Ad } from '@/types/ad';
import SearchHeader from './components/search-header';
import SearchPagination from './components/search-pagination';
import SearchResults from './components/search-results';
import SearchToolbar, {
    type SearchAdTypeFilter,
} from './components/search-toolbar';

interface SearchPageProps {
    search: string;
}

export default function SearchPage({ search }: SearchPageProps) {
    const { isArabic, tSearch } = useTranslations();

    const [page, setPage] = useState(1);
    const [typeFilter, setTypeFilter] = useState<SearchAdTypeFilter>('all');

    const {
        ads,
        adsPagination,
        adsIsLoading,
        adsIsFetching,
        adsIsError,
        adsRefetch,
    } = useAds({
        search,
        page,
        type: typeFilter,
        perPage: 12,
    });

    const adItems: Ad[] = useMemo(
        () => (Array.isArray(ads?.data) ? ads.data : []),
        [ads],
    );

    const trimmedSearch = search.trim();
    const pageTitle = trimmedSearch
        ? tSearch('page_title_with_query', { query: trimmedSearch })
        : tSearch('page_title');

    const handleTypeFilterChange = (nextType: SearchAdTypeFilter) => {
        setTypeFilter(nextType);
        setPage(1);
    };

    const handlePageChange = (nextPage: number) => {
        setPage(nextPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleReset = () => {
        setTypeFilter('all');
        setPage(1);

        if (trimmedSearch) {
            router.get(
                searchRoute.url(),
                {},
                {
                    preserveState: false,
                    preserveScroll: false,
                },
            );
        }
    };

    return (
        <PublicLayout>
            <Head title={pageTitle} />
            <Loader />

            <main
                dir={isArabic ? 'rtl' : 'ltr'}
                className="min-h-[calc(100vh-4rem)] bg-muted/30 pb-24 md:pb-12"
            >
                <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                    <SearchHeader
                        key={search}
                        search={search}
                        totalCount={adsPagination?.total}
                    />

                    <SearchToolbar
                        typeFilter={typeFilter}
                        onTypeFilterChange={handleTypeFilterChange}
                        pagination={adsPagination}
                        isFetching={adsIsFetching}
                        hasSearchQuery={trimmedSearch !== ''}
                        onReset={handleReset}
                    />

                    <SearchResults
                        items={adItems}
                        search={search}
                        isLoading={adsIsLoading}
                        isError={adsIsError}
                        onRetry={() => {
                            void adsRefetch();
                        }}
                        onResetFilters={handleReset}
                        hasActiveFilters={
                            trimmedSearch !== '' || typeFilter !== 'all'
                        }
                    />

                    {!adsIsLoading && !adsIsError && (
                        <SearchPagination
                            pagination={adsPagination}
                            onPageChange={handlePageChange}
                        />
                    )}
                </div>
            </main>
        </PublicLayout>
    );
}
