import { ChevronsDownUp, ChevronsUpDown, Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import type { CategoryStatusFilter } from './category-types';

interface CategoryToolbarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    statusFilter: CategoryStatusFilter;
    onStatusFilterChange: (filter: CategoryStatusFilter) => void;
    filteredParentCount: number;
    hasExpandableParents: boolean;
    onExpandAll: () => void;
    onCollapseAll: () => void;
}

const STATUS_OPTIONS: CategoryStatusFilter[] = ['all', 'active', 'inactive'];

export default function CategoryToolbar({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    filteredParentCount,
    hasExpandableParents,
    onExpandAll,
    onCollapseAll,
}: CategoryToolbarProps) {
    const { tCategories } = useTranslations();

    const getStatusLabel = (status: CategoryStatusFilter): string => {
        switch (status) {
            case 'active':
                return tCategories('filter_active');
            case 'inactive':
                return tCategories('filter_inactive');
            default:
                return tCategories('filter_all');
        }
    };

    return (
        <div className="flex flex-col gap-3 rounded-xl border border-gray-200/80 bg-white p-3.5 shadow-xs lg:flex-row lg:items-center lg:justify-between dark:border-gray-800 dark:bg-gray-900">
            <div className="relative flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder={tCategories('search_placeholder')}
                    aria-label={tCategories('search_placeholder')}
                    className="ps-9 pe-9"
                />

                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label={tCategories('clear_search')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">
                {hasExpandableParents && (
                    <div className="flex items-center gap-1">
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={onExpandAll}
                            className="h-8 gap-1.5 px-2.5 text-xs"
                        >
                            <ChevronsUpDown className="size-3.5" />
                            {tCategories('expand_all')}
                        </Button>

                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={onCollapseAll}
                            className="h-8 gap-1.5 px-2.5 text-xs"
                        >
                            <ChevronsDownUp className="size-3.5" />
                            {tCategories('collapse_all')}
                        </Button>
                    </div>
                )}

                <div
                    role="group"
                    aria-label={tCategories('status')}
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
                    {tCategories('results_count', {
                        count: filteredParentCount,
                    })}
                </Badge>
            </div>
        </div>
    );
}
