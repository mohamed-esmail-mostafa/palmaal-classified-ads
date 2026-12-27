import {
    ArrowUpDown,
    ExternalLink,
    ImageIcon,
    Link2,
    Pencil,
    Plus,
    SearchX,
    Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import type { Banner } from './banner-types';

interface BannerGridProps {
    banners: Banner[];
    hasAnyBanners: boolean;
    onEdit: (banner: Banner) => void;
    onDelete: (banner: Banner) => void;
    onCreate: () => void;
    onResetFilters: () => void;
}

export default function BannerGrid({
    banners,
    hasAnyBanners,
    onEdit,
    onDelete,
    onCreate,
    onResetFilters,
}: BannerGridProps) {
    const { tBanners } = useTranslations();

    if (banners.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-xs dark:border-gray-800 dark:bg-gray-900">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {hasAnyBanners ? (
                        <SearchX className="size-6" />
                    ) : (
                        <ImageIcon className="size-6" />
                    )}
                </div>

                <h3 className="text-base font-semibold text-foreground">
                    {hasAnyBanners
                        ? tBanners('no_results_title')
                        : tBanners('empty_title')}
                </h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {hasAnyBanners
                        ? tBanners('no_results_description')
                        : tBanners('empty_description')}
                </p>

                <div className="mt-5">
                    {hasAnyBanners ? (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onResetFilters}
                        >
                            {tBanners('clear_search')}
                        </Button>
                    ) : (
                        <Button type="button" onClick={onCreate}>
                            <Plus className="size-4" />
                            {tBanners('add_banner')}
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {banners.map((banner) => (
                <Card
                    key={banner.id}
                    className="group flex flex-col overflow-hidden border-gray-200/80 py-0 shadow-xs transition-all hover:shadow-md dark:border-gray-800"
                >
                    <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                        <img
                            src={banner.image}
                            alt={banner.title}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />

                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent" />

                        <div className="absolute start-3 top-3 flex items-center gap-1.5">
                            <Badge
                                className={cn(
                                    'text-[11px] shadow-xs',
                                    banner.is_active
                                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                        : 'bg-gray-800/80 text-gray-200 hover:bg-gray-800',
                                )}
                            >
                                {banner.is_active
                                    ? tBanners('active')
                                    : tBanners('inactive')}
                            </Badge>
                        </div>

                        <Badge
                            variant="secondary"
                            className="absolute end-3 top-3 gap-1 bg-black/70 text-[11px] text-white shadow-xs hover:bg-black/80"
                        >
                            <ArrowUpDown className="size-3" />
                            <span className="tabular-nums">
                                #{banner.sort_order}
                            </span>
                        </Badge>
                    </div>

                    <CardContent className="flex flex-1 flex-col justify-between gap-4 p-4">
                        <div className="space-y-2">
                            <h3 className="line-clamp-1 text-base font-bold text-foreground">
                                {banner.title}
                            </h3>

                            {banner.description ? (
                                <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                    {banner.description}
                                </p>
                            ) : (
                                <p className="text-xs text-muted-foreground/70 italic">
                                    {tBanners('no_description')}
                                </p>
                            )}
                        </div>

                        <div className="space-y-3 border-t border-gray-100 pt-3 dark:border-gray-800">
                            {banner.button_text || banner.button_url ? (
                                <div className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
                                    <div className="flex min-w-0 items-center gap-1.5">
                                        <Link2 className="size-3.5 shrink-0 text-primary" />
                                        <span className="truncate font-medium text-foreground">
                                            {banner.button_text ||
                                                banner.button_url}
                                        </span>
                                    </div>

                                    {banner.button_url && (
                                        <a
                                            href={banner.button_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title={tBanners('open_link')}
                                            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-primary hover:underline"
                                            dir="ltr"
                                        >
                                            <span className="max-w-28 truncate">
                                                {banner.button_url}
                                            </span>
                                            <ExternalLink className="size-3" />
                                        </a>
                                    )}
                                </div>
                            ) : (
                                <div className="rounded-lg bg-muted/20 px-3 py-2 text-xs text-muted-foreground/70">
                                    {tBanners('no_button')}
                                </div>
                            )}

                            <div className="flex items-center justify-end gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => onEdit(banner)}
                                    className="flex-1 gap-1.5"
                                >
                                    <Pencil className="size-3.5" />
                                    {tBanners('edit')}
                                </Button>

                                <Button
                                    type="button"
                                    size="sm"
                                    variant="destructive"
                                    onClick={() => onDelete(banner)}
                                    className="flex-1 gap-1.5"
                                >
                                    <Trash2 className="size-3.5" />
                                    {tBanners('delete')}
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
