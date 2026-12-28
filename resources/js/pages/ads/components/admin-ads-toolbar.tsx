import { Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import useTranslations from '@/hooks/use-translations';
import type { AdminAdStatusFilter, AdminAdTypeFilter } from './admin-ad-types';

interface AdminAdsToolbarProps {
    searchQuery: string;
    onSearchChange: (value: string) => void;
    statusFilter: AdminAdStatusFilter;
    onStatusFilterChange: (filter: AdminAdStatusFilter) => void;
    typeFilter: AdminAdTypeFilter;
    onTypeFilterChange: (filter: AdminAdTypeFilter) => void;
    totalCount: number;
}

const STATUS_OPTIONS: AdminAdStatusFilter[] = [
    'all',
    'pending',
    'approved',
    'rejected',
];

export default function AdminAdsToolbar({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    typeFilter,
    onTypeFilterChange,
    totalCount,
}: AdminAdsToolbarProps) {
    const { tAds } = useTranslations();

    const getStatusLabel = (status: AdminAdStatusFilter): string => {
        switch (status) {
            case 'pending':
                return tAds('filter_pending');
            case 'approved':
                return tAds('filter_approved');
            case 'rejected':
                return tAds('filter_rejected');
            default:
                return tAds('filter_all');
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
                    placeholder={tAds('search_placeholder')}
                    aria-label={tAds('search_placeholder')}
                    className="ps-9 pe-9"
                />

                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange('')}
                        aria-label={tAds('clear_search')}
                        className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-sm p-0.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <X className="size-3.5" />
                    </button>
                )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">
                <div
                    role="group"
                    aria-label={tAds('table_status')}
                    className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-gray-200/80 bg-muted/40 p-1 dark:border-gray-800"
                >
                    {STATUS_OPTIONS.map((option) => (
                        <Button
                            key={option}
                            type="button"
                            size="sm"
                            variant={
                                statusFilter === option ? 'default' : 'ghost'
                            }
                            onClick={() => onStatusFilterChange(option)}
                            className="h-7 px-2.5 text-xs"
                        >
                            {getStatusLabel(option)}
                        </Button>
                    ))}
                </div>

                <Select
                    value={typeFilter}
                    onValueChange={(value: AdminAdTypeFilter) =>
                        onTypeFilterChange(value)
                    }
                >
                    <SelectTrigger className="h-9 w-36 text-xs">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            {tAds('filter_type_all')}
                        </SelectItem>
                        <SelectItem value="free">
                            {tAds('filter_type_free')}
                        </SelectItem>
                        <SelectItem value="paid">
                            {tAds('filter_type_paid')}
                        </SelectItem>
                    </SelectContent>
                </Select>

                <Badge variant="secondary" className="h-7 px-2.5 text-xs">
                    {tAds('results_count', { count: totalCount })}
                </Badge>
            </div>
        </div>
    );
}
