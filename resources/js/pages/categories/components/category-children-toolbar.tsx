import { LayoutGrid, List, Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import type { CategoryViewMode } from '@/types/category';

interface CategoryChildrenToolbarProps {
    totalCount: number;
    filteredCount: number;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    viewMode: CategoryViewMode;
    onViewModeChange: (mode: CategoryViewMode) => void;
}

export default function CategoryChildrenToolbar({
    totalCount,
    filteredCount,
    searchQuery,
    onSearchChange,
    viewMode,
    onViewModeChange,
}: CategoryChildrenToolbarProps) {
    const { tCategories } = useTranslations();
    const isFiltered = searchQuery.trim().length > 0;

    return (
        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card p-4 shadow-xs sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                            {tCategories('subcategories_heading')}
                        </h2>
                        <Badge
                            variant="secondary"
                            className="bg-primary/10 text-primary tabular-nums hover:bg-primary/15"
                        >
                            {isFiltered
                                ? tCategories('filtered_results_count', {
                                      count: filteredCount,
                                      total: totalCount,
                                  })
                                : tCategories('subcategories_count', {
                                      count: totalCount,
                                  })}
                        </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        {tCategories('subcategories_subheading')}
                    </p>
                </div>

                {/* View Switcher */}
                <div
                    role="group"
                    aria-label={tCategories('view_mode_label')}
                    className="inline-flex w-fit items-center gap-1 rounded-xl border border-border bg-muted/50 p-1"
                >
                    <Button
                        type="button"
                        size="sm"
                        variant={viewMode === 'list' ? 'default' : 'ghost'}
                        aria-pressed={viewMode === 'list'}
                        onClick={() => onViewModeChange('list')}
                        className={cn(
                            'h-8 gap-1.5 rounded-lg px-3 text-xs font-semibold',
                            viewMode !== 'list' && 'text-muted-foreground',
                        )}
                    >
                        <List className="size-3.5" />
                        <span>{tCategories('view_list')}</span>
                    </Button>

                    <Button
                        type="button"
                        size="sm"
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        aria-pressed={viewMode === 'grid'}
                        onClick={() => onViewModeChange('grid')}
                        className={cn(
                            'h-8 gap-1.5 rounded-lg px-3 text-xs font-semibold',
                            viewMode !== 'grid' && 'text-muted-foreground',
                        )}
                    >
                        <LayoutGrid className="size-3.5" />
                        <span>{tCategories('view_grid')}</span>
                    </Button>
                </div>
            </div>

            {totalCount > 0 && (
                <div className="relative">
                    <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder={tCategories(
                            'search_subcategories_placeholder',
                        )}
                        aria-label={tCategories(
                            'search_subcategories_placeholder',
                        )}
                        className="h-10 rounded-xl bg-background ps-10 pe-10"
                    />
                    {isFiltered && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label={tCategories('clear_search')}
                            title={tCategories('clear_search')}
                            className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-3.5" />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
