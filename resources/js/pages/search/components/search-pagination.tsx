import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AdsPaginationMeta } from '@/hooks/ads/use-ads';
import useTranslations from '@/hooks/use-translations';

interface SearchPaginationProps {
    pagination: AdsPaginationMeta | null;
    onPageChange: (page: number) => void;
}

export default function SearchPagination({
    pagination,
    onPageChange,
}: SearchPaginationProps) {
    const { isArabic, tSearch } = useTranslations();

    if (!pagination || pagination.last_page <= 1) {
        return null;
    }

    const { current_page: currentPage, last_page: lastPage } = pagination;

    return (
        <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-xs">
            <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="gap-1.5"
            >
                {isArabic ? (
                    <ChevronRight className="size-4" />
                ) : (
                    <ChevronLeft className="size-4" />
                )}
                <span>{tSearch('previous_page')}</span>
            </Button>

            <span className="text-xs font-medium text-muted-foreground tabular-nums sm:text-sm">
                {tSearch('page_of', {
                    current: currentPage,
                    total: lastPage,
                })}
            </span>

            <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={currentPage >= lastPage}
                onClick={() => onPageChange(currentPage + 1)}
                className="gap-1.5"
            >
                <span>{tSearch('next_page')}</span>
                {isArabic ? (
                    <ChevronLeft className="size-4" />
                ) : (
                    <ChevronRight className="size-4" />
                )}
            </Button>
        </div>
    );
}
