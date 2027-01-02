import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AdsPaginationMeta } from '@/hooks/ads/use-ads';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';

export type SearchAdTypeFilter = 'all' | 'free' | 'paid';

interface SearchToolbarProps {
    typeFilter: SearchAdTypeFilter;
    onTypeFilterChange: (type: SearchAdTypeFilter) => void;
    pagination: AdsPaginationMeta | null;
    isFetching: boolean;
    hasSearchQuery: boolean;
    onReset: () => void;
}

export default function SearchToolbar({
    typeFilter,
    onTypeFilterChange,
    pagination,
    isFetching,
    hasSearchQuery,
    onReset,
}: SearchToolbarProps) {
    const { tSearch } = useTranslations();

    const typeOptions: Array<{ value: SearchAdTypeFilter; label: string }> = [
        { value: 'all', label: tSearch('filter_all') },
        { value: 'free', label: tSearch('filter_free') },
        { value: 'paid', label: tSearch('filter_paid') },
    ];

    const hasResettableState = hasSearchQuery || typeFilter !== 'all';

    return (
        <div className="flex flex-col gap-3 rounded-2xl border border-border/80 bg-card p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted-foreground sm:text-sm">
                {pagination &&
                    pagination.total > 0 &&
                    pagination.from !== null &&
                    pagination.to !== null && (
                        <span className="font-medium text-foreground tabular-nums">
                            {tSearch('showing_range', {
                                from: pagination.from,
                                to: pagination.to,
                                total: pagination.total,
                            })}
                        </span>
                    )}

                {isFetching && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-primary">
                        <Loader2 className="size-3.5 animate-spin" />
                        <span>{tSearch('updating')}</span>
                    </span>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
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

                {hasResettableState && (
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={onReset}
                        className="h-9 rounded-xl text-xs"
                    >
                        {tSearch('reset_filters')}
                    </Button>
                )}
            </div>
        </div>
    );
}
