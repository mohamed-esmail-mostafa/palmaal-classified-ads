import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useTranslations from '@/hooks/use-translations';
import type { PlaceFilter } from './place-types';

interface PlaceToolbarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    filter: PlaceFilter;
    onFilterChange: (filter: PlaceFilter) => void;
    filteredCount: number;
}

const FILTER_OPTIONS: PlaceFilter[] = ['all', 'mapped', 'unmapped'];

export default function PlaceToolbar({
    searchQuery,
    onSearchChange,
    filter,
    onFilterChange,
    filteredCount,
}: PlaceToolbarProps) {
    const { tPlaces } = useTranslations();

    const getFilterLabel = (option: PlaceFilter): string => {
        switch (option) {
            case 'mapped':
                return tPlaces('filter_mapped');
            case 'unmapped':
                return tPlaces('filter_unmapped');
            default:
                return tPlaces('filter_all');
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
                    placeholder={tPlaces('search_placeholder')}
                    aria-label={tPlaces('search_placeholder')}
                    className="ps-9 pe-9"
                />

                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label={tPlaces('clear_search')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                <div
                    role="group"
                    aria-label={tPlaces('coordinates')}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200/80 bg-muted/40 p-1 dark:border-gray-800"
                >
                    {FILTER_OPTIONS.map((option) => {
                        const isActive = filter === option;

                        return (
                            <Button
                                key={option}
                                type="button"
                                size="sm"
                                variant={isActive ? 'default' : 'ghost'}
                                onClick={() => onFilterChange(option)}
                                className="h-7 px-2.5 text-xs"
                            >
                                {getFilterLabel(option)}
                            </Button>
                        );
                    })}
                </div>

                <Badge variant="secondary" className="h-7 px-2.5 text-xs">
                    {tPlaces('results_count', { count: filteredCount })}
                </Badge>
            </div>
        </div>
    );
}
