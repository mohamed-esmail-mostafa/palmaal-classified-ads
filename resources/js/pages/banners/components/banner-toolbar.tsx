import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import type { BannerStatusFilter } from './banner-types';

interface BannerToolbarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    statusFilter: BannerStatusFilter;
    onStatusFilterChange: (filter: BannerStatusFilter) => void;
    filteredCount: number;
}

const STATUS_OPTIONS: BannerStatusFilter[] = ['all', 'active', 'inactive'];

export default function BannerToolbar({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    filteredCount,
}: BannerToolbarProps) {
    const { tBanners } = useTranslations();

    const getStatusLabel = (status: BannerStatusFilter): string => {
        switch (status) {
            case 'active':
                return tBanners('filter_active');
            case 'inactive':
                return tBanners('filter_inactive');
            default:
                return tBanners('filter_all');
        }
    };

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-gray-900">
            <div className="relative flex-1 sm:max-w-sm">
                <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder={tBanners('search_placeholder')}
                    aria-label={tBanners('search_placeholder')}
                    className="ps-9 pe-9"
                />

                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label={tBanners('clear_search')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                <div
                    role="group"
                    aria-label={tBanners('status')}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200/80 bg-muted/40 p-1 dark:border-gray-800"
                >
                    {STATUS_OPTIONS.map((option) => {
                        const isActive = statusFilter === option;

                        return (
                            <Button
                                key={option}
                                type="button"
                                size="sm"
                                variant={isActive ? 'default' : 'ghost'}
                                onClick={() => onStatusFilterChange(option)}
                                className="h-7 px-2.5 text-xs"
                            >
                                {getStatusLabel(option)}
                            </Button>
                        );
                    })}
                </div>

                <Badge variant="secondary" className="h-7 px-2.5 text-xs">
                    {tBanners('results_count', { count: filteredCount })}
                </Badge>
            </div>
        </div>
    );
}
