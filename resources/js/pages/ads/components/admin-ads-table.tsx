import {
    Check,
    ChevronLeft,
    ChevronRight,
    Eye,
    ImageIcon,
    Layers,
    Mail,
    MapPin,
    Pencil,
    Phone,
    RefreshCw,
    SearchX,
    Sparkles,
    Tag,
    Trash2,
    X,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { AdsPaginationMeta } from '@/hooks/ads/use-ads';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import {
    formatAdminAdPrice,
    getAdminAdCategoryName,
    getAdminAdPlaceName,
    type AdModerationStatus,
    type AdminAd,
} from './admin-ad-types';

interface AdminAdsTableProps {
    ads: AdminAd[];
    pagination: AdsPaginationMeta | null;
    isLoading: boolean;
    isError: boolean;
    hasActiveFilters: boolean;
    updatingAdId: number | null;
    onRetry: () => void;
    onResetFilters: () => void;
    onPageChange: (page: number) => void;
    onPreview: (ad: AdminAd) => void;
    onEdit: (ad: AdminAd) => void;
    onDelete: (ad: AdminAd) => void;
    onQuickStatus: (ad: AdminAd, status: AdModerationStatus) => void;
    onToggleFlag: (
        ad: AdminAd,
        field: 'published' | 'featured',
        value: boolean,
    ) => void;
}

export default function AdminAdsTable({
    ads,
    pagination,
    isLoading,
    isError,
    hasActiveFilters,
    updatingAdId,
    onRetry,
    onResetFilters,
    onPageChange,
    onPreview,
    onEdit,
    onDelete,
    onQuickStatus,
    onToggleFlag,
}: AdminAdsTableProps) {
    const { tAds, isArabic } = useTranslations();

    const getStatusBadge = (status: AdModerationStatus) => {
        switch (status) {
            case 'approved':
                return (
                    <Badge className="bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-300">
                        {tAds('status_approved')}
                    </Badge>
                );
            case 'rejected':
                return (
                    <Badge variant="destructive">
                        {tAds('status_rejected')}
                    </Badge>
                );
            default:
                return (
                    <Badge className="bg-amber-500/15 text-amber-700 hover:bg-amber-500/20 dark:bg-amber-500/20 dark:text-amber-300">
                        {tAds('status_pending')}
                    </Badge>
                );
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-3 rounded-xl border border-gray-200/80 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 w-full rounded-lg" />
                ))}
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-sm text-destructive">
                <span>{tAds('load_error')}</span>
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onRetry}
                    className="gap-1.5"
                >
                    <RefreshCw className="size-3.5" />
                    {tAds('retry')}
                </Button>
            </div>
        );
    }

    if (ads.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-xs dark:border-gray-800 dark:bg-gray-900">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {hasActiveFilters ? (
                        <SearchX className="size-6" />
                    ) : (
                        <Layers className="size-6" />
                    )}
                </div>

                <h3 className="text-base font-semibold text-foreground">
                    {tAds('empty_title')}
                </h3>
                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {tAds('empty_description')}
                </p>

                {hasActiveFilters && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onResetFilters}
                        className="mt-5"
                    >
                        {tAds('reset_filters')}
                    </Button>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>{tAds('table_ad')}</TableHead>
                        <TableHead>{tAds('table_category_place')}</TableHead>
                        <TableHead>{tAds('table_advertiser')}</TableHead>
                        <TableHead>{tAds('table_price_type')}</TableHead>
                        <TableHead>{tAds('table_status')}</TableHead>
                        <TableHead>{tAds('table_visibility')}</TableHead>
                        <TableHead>{tAds('table_views')}</TableHead>
                        <TableHead className="text-end">
                            {tAds('table_actions')}
                        </TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {ads.map((ad) => {
                        const coverImage = ad.images?.[0]?.image ?? null;
                        const categoryName = getAdminAdCategoryName(
                            ad,
                            isArabic,
                        );
                        const placeName = getAdminAdPlaceName(ad, isArabic);
                        const isBusy = updatingAdId === ad.id;

                        return (
                            <TableRow key={ad.id}>
                                {/* Ad Info */}
                                <TableCell className="min-w-64">
                                    <div className="flex items-start gap-3">
                                        <button
                                            type="button"
                                            onClick={() => onPreview(ad)}
                                            className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200/80 bg-muted dark:border-gray-800"
                                        >
                                            {coverImage ? (
                                                <img
                                                    src={coverImage}
                                                    alt={ad.title}
                                                    className="size-full object-cover"
                                                />
                                            ) : (
                                                <ImageIcon className="size-5 text-muted-foreground/60" />
                                            )}
                                        </button>

                                        <div className="min-w-0 space-y-1">
                                            <button
                                                type="button"
                                                onClick={() => onPreview(ad)}
                                                className="line-clamp-1 text-start font-semibold text-foreground transition-colors hover:text-primary"
                                            >
                                                {ad.title}
                                            </button>

                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {ad.reference_number && (
                                                    <Badge
                                                        variant="outline"
                                                        dir="ltr"
                                                        className="font-mono text-[10px]"
                                                    >
                                                        {ad.reference_number}
                                                    </Badge>
                                                )}

                                                <span className="text-[11px] text-muted-foreground">
                                                    {tAds('photos_count', {
                                                        count:
                                                            ad.images?.length ??
                                                            0,
                                                    })}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Category & Place */}
                                <TableCell className="min-w-40">
                                    <div className="flex flex-col gap-1.5">
                                        {categoryName ? (
                                            <Badge
                                                variant="outline"
                                                className="w-fit gap-1 text-[11px]"
                                            >
                                                <Tag className="size-3 text-primary" />
                                                {categoryName}
                                            </Badge>
                                        ) : null}

                                        {placeName ? (
                                            <Badge
                                                variant="outline"
                                                className="w-fit gap-1 text-[11px]"
                                            >
                                                <MapPin className="size-3 text-emerald-600 dark:text-emerald-400" />
                                                {placeName}
                                            </Badge>
                                        ) : null}

                                        {!categoryName && !placeName && (
                                            <span className="text-xs text-muted-foreground">
                                                -
                                            </span>
                                        )}
                                    </div>
                                </TableCell>

                                {/* Advertiser */}
                                <TableCell className="min-w-44">
                                    <div className="space-y-1 text-xs">
                                        <p className="font-medium text-foreground">
                                            {ad.name || '-'}
                                        </p>
                                        {ad.phone && (
                                            <p
                                                dir="ltr"
                                                className="flex items-center gap-1 text-muted-foreground"
                                            >
                                                <Phone className="size-3" />
                                                <span>{ad.phone}</span>
                                            </p>
                                        )}
                                        {ad.email && (
                                            <p
                                                dir="ltr"
                                                className="flex items-center gap-1 truncate text-muted-foreground"
                                            >
                                                <Mail className="size-3" />
                                                <span className="max-w-36 truncate">
                                                    {ad.email}
                                                </span>
                                            </p>
                                        )}
                                    </div>
                                </TableCell>

                                {/* Price & Type */}
                                <TableCell className="whitespace-nowrap">
                                    <div className="space-y-1">
                                        <p className="font-semibold text-primary tabular-nums">
                                            {formatAdminAdPrice(
                                                ad.price,
                                                tAds('negotiable'),
                                            )}
                                        </p>
                                        <Badge
                                            variant={
                                                ad.type === 'paid'
                                                    ? 'default'
                                                    : 'secondary'
                                            }
                                            className="text-[10px]"
                                        >
                                            {ad.type === 'paid'
                                                ? tAds('filter_type_paid')
                                                : tAds('filter_type_free')}
                                        </Badge>
                                    </div>
                                </TableCell>

                                {/* Moderation Status */}
                                <TableCell className="whitespace-nowrap">
                                    <div className="flex flex-col items-start gap-1.5">
                                        {getStatusBadge(ad.status)}

                                        <div className="flex items-center gap-1">
                                            {ad.status !== 'approved' && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    disabled={isBusy}
                                                    onClick={() =>
                                                        onQuickStatus(
                                                            ad,
                                                            'approved',
                                                        )
                                                    }
                                                    title={tAds('approve')}
                                                    className="h-6 gap-1 px-1.5 text-[11px] text-emerald-700 hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-emerald-400"
                                                >
                                                    <Check className="size-3" />
                                                    {tAds('approve')}
                                                </Button>
                                            )}

                                            {ad.status !== 'rejected' && (
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="ghost"
                                                    disabled={isBusy}
                                                    onClick={() =>
                                                        onQuickStatus(
                                                            ad,
                                                            'rejected',
                                                        )
                                                    }
                                                    title={tAds('reject')}
                                                    className="h-6 gap-1 px-1.5 text-[11px] text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                >
                                                    <X className="size-3" />
                                                    {tAds('reject')}
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Visibility Toggles */}
                                <TableCell className="whitespace-nowrap">
                                    <div className="space-y-2 text-xs">
                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={ad.published}
                                                disabled={isBusy}
                                                onCheckedChange={(checked) =>
                                                    onToggleFlag(
                                                        ad,
                                                        'published',
                                                        checked,
                                                    )
                                                }
                                                aria-label={tAds('published')}
                                            />
                                            <span className="text-muted-foreground">
                                                {ad.published
                                                    ? tAds('published')
                                                    : tAds('unpublished')}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <Switch
                                                checked={ad.featured}
                                                disabled={isBusy}
                                                onCheckedChange={(checked) =>
                                                    onToggleFlag(
                                                        ad,
                                                        'featured',
                                                        checked,
                                                    )
                                                }
                                                aria-label={tAds('featured')}
                                            />
                                            <span
                                                className={cn(
                                                    'inline-flex items-center gap-1',
                                                    ad.featured
                                                        ? 'font-medium text-amber-600 dark:text-amber-400'
                                                        : 'text-muted-foreground',
                                                )}
                                            >
                                                <Sparkles className="size-3" />
                                                {tAds('featured')}
                                            </span>
                                        </div>
                                    </div>
                                </TableCell>

                                {/* Views */}
                                <TableCell className="whitespace-nowrap tabular-nums">
                                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                                        <Eye className="size-3.5" />
                                        {ad.views}
                                    </span>
                                </TableCell>

                                {/* Actions */}
                                <TableCell>
                                    <div className="flex items-center justify-end gap-1.5">
                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="outline"
                                            aria-label={tAds('view_details')}
                                            title={tAds('view_details')}
                                            onClick={() => onPreview(ad)}
                                            className="size-8"
                                        >
                                            <Eye className="size-3.5" />
                                        </Button>

                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="outline"
                                            aria-label={tAds('edit')}
                                            title={tAds('edit')}
                                            onClick={() => onEdit(ad)}
                                            className="size-8"
                                        >
                                            <Pencil className="size-3.5" />
                                        </Button>

                                        <Button
                                            type="button"
                                            size="icon"
                                            variant="destructive"
                                            aria-label={tAds('delete')}
                                            title={tAds('delete')}
                                            onClick={() => onDelete(ad)}
                                            className="size-8"
                                        >
                                            <Trash2 className="size-3.5" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>

            {/* Pagination Footer */}
            {pagination && pagination.last_page > 1 && (
                <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-gray-200/80 bg-white px-4 py-3 text-xs sm:flex-row dark:border-gray-800 dark:bg-gray-900">
                    <span className="text-muted-foreground">
                        {tAds('pagination_showing', {
                            from: pagination.from ?? 0,
                            to: pagination.to ?? 0,
                            total: pagination.total,
                        })}
                    </span>

                    <div className="flex items-center gap-2">
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={pagination.current_page <= 1}
                            onClick={() =>
                                onPageChange(pagination.current_page - 1)
                            }
                            className="h-8 gap-1 px-2.5 text-xs"
                        >
                            {isArabic ? (
                                <ChevronRight className="size-3.5" />
                            ) : (
                                <ChevronLeft className="size-3.5" />
                            )}
                            {tAds('pagination_prev')}
                        </Button>

                        <span className="px-2 font-medium text-foreground tabular-nums">
                            {tAds('pagination_page', {
                                current: pagination.current_page,
                                last: pagination.last_page,
                            })}
                        </span>

                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            disabled={
                                pagination.current_page >= pagination.last_page
                            }
                            onClick={() =>
                                onPageChange(pagination.current_page + 1)
                            }
                            className="h-8 gap-1 px-2.5 text-xs"
                        >
                            {tAds('pagination_next')}
                            {isArabic ? (
                                <ChevronLeft className="size-3.5" />
                            ) : (
                                <ChevronRight className="size-3.5" />
                            )}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
