import { LayoutGrid, List, Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import type { FavoriteAdTypeFilter, FavoriteViewMode } from './favorite-types';

interface FavoriteToolbarProps {
    totalCount: number;
    filteredCount: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    typeFilter: FavoriteAdTypeFilter;
    onTypeFilterChange: (filter: FavoriteAdTypeFilter) => void;
    viewMode: FavoriteViewMode;
    onViewModeChange: (mode: FavoriteViewMode) => void;
}

export default function FavoriteToolbar({
    totalCount,
    filteredCount,
    searchQuery,
    onSearchChange,
    typeFilter,
    onTypeFilterChange,
    viewMode,
    onViewModeChange,
}: FavoriteToolbarProps) {
    const { tFavorites } = useTranslations();

    const hasFilters = searchQuery.trim() !== '' || typeFilter !== 'all';

    const typeOptions: Array<{ value: FavoriteAdTypeFilter; label: string }> = [
        { value: 'all', label: tFavorites('filter_all') },
        { value: 'free', label: tFavorites('filter_free') },
        { value: 'paid', label: tFavorites('filter_paid') },
    ];

    return (
        <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                {/* Search */}
                <div className="relative flex-1 md:max-w-md">
                    <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder={tFavorites('search_placeholder')}
                        aria-label={tFavorites('search_placeholder')}
                        className="h-10 rounded-xl bg-background ps-10 pe-10"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label={tFavorites('clear_search')}
                            title={tFavorites('clear_search')}
                            className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>

                {/* Filters & View Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 md:justify-end">
                    <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-muted/40 p-1">
                        {typeOptions.map((option) => (
                            <Button
                                key={option.value}
                                type="button"
                                size="sm"
                                variant={
                                    typeFilter === option.value
                                        ? 'default'
                                        : 'ghost'
                                }
                                onClick={() => onTypeFilterChange(option.value)}
                                className={cn(
                                    'h-8 rounded-lg px-3 text-xs font-semibold',
                                    typeFilter !== option.value &&
                                        'text-muted-foreground',
                                )}
                            >
                                {option.label}
                            </Button>
                        ))}
                    </div>

                    <div
                        role="group"
                        aria-label={tFavorites('view_mode_label')}
                        className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/40 p-1"
                    >
                        <Button
                            type="button"
                            size="sm"
                            variant={viewMode === 'grid' ? 'default' : 'ghost'}
                            aria-pressed={viewMode === 'grid'}
                            onClick={() => onViewModeChange('grid')}
                            className={cn(
                                'h-8 gap-1.5 rounded-lg px-2.5 text-xs font-semibold',
                                viewMode !== 'grid' && 'text-muted-foreground',
                            )}
                        >
                            <LayoutGrid className="size-3.5" />
                            <span className="hidden sm:inline">
                                {tFavorites('view_grid')}
                            </span>
                        </Button>

                        <Button
                            type="button"
                            size="sm"
                            variant={viewMode === 'list' ? 'default' : 'ghost'}
                            aria-pressed={viewMode === 'list'}
                            onClick={() => onViewModeChange('list')}
                            className={cn(
                                'h-8 gap-1.5 rounded-lg px-2.5 text-xs font-semibold',
                                viewMode !== 'list' && 'text-muted-foreground',
                            )}
                        >
                            <List className="size-3.5" />
                            <span className="hidden sm:inline">
                                {tFavorites('view_list')}
                            </span>
                        </Button>
                    </div>
                </div>
            </div>

            {hasFilters && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 text-xs">
                    <Badge
                        variant="secondary"
                        className="bg-primary/10 text-primary tabular-nums"
                    >
                        {tFavorites('filtered_count', {
                            count: filteredCount,
                            total: totalCount,
                        })}
                    </Badge>

                    <button
                        type="button"
                        onClick={() => {
                            onSearchChange('');
                            onTypeFilterChange('all');
                        }}
                        className="font-semibold text-primary hover:underline"
                    >
                        {tFavorites('reset_filters')}
                    </button>
                </div>
            )}
        </div>
    );
}
