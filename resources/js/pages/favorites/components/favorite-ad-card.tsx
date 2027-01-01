import {
    BookmarkMinus,
    Calendar,
    Eye,
    ImageIcon,
    Images,
    Loader2,
    MapPin,
    MessageCircle,
    Phone,
    Sparkles,
    Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import {
    formatAdPrice,
    getHomeCategoryLabel,
    getHomePlaceLabel,
    type HomeAd,
    type HomeCategory,
    type HomePlace,
} from '@/pages/home/components/home-types';
import {
    formatFavoriteSavedDate,
    type FavoriteItem,
    type FavoriteViewMode,
} from './favorite-types';

interface FavoriteAdCardProps {
    favorite: FavoriteItem;
    category?: HomeCategory;
    place?: HomePlace;
    viewMode: FavoriteViewMode;
    isRemoving: boolean;
    onSelectAd: (ad: HomeAd) => void;
    onRemove: (adId: number) => void;
}

export default function FavoriteAdCard({
    favorite,
    category,
    place,
    viewMode,
    isRemoving,
    onSelectAd,
    onRemove,
}: FavoriteAdCardProps) {
    const { isArabic, tFavorites } = useTranslations();
    const ad = favorite.ad;

    if (!ad) {
        return (
            <Card className="flex items-center justify-between gap-4 border-dashed border-border p-4">
                <span className="text-sm text-muted-foreground">
                    {tFavorites('ad_unavailable')}
                </span>
                <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={isRemoving}
                    onClick={() => onRemove(favorite.ad_id)}
                    className="gap-1.5 text-destructive hover:text-destructive"
                >
                    {isRemoving ? (
                        <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                        <BookmarkMinus className="size-3.5" />
                    )}
                    <span>{tFavorites('remove_favorite')}</span>
                </Button>
            </Card>
        );
    }

    const coverImage = ad.images?.[0]?.image ?? null;
    const imagesCount = ad.images?.length ?? 0;
    const savedDate = formatFavoriteSavedDate(favorite.created_at, isArabic);
    const isList = viewMode === 'list';

    return (
        <Card
            className={cn(
                'group relative overflow-hidden border-border/80 py-0 shadow-xs transition-all duration-200 hover:border-primary/40 hover:shadow-md',
                isList
                    ? 'flex flex-col sm:flex-row'
                    : 'flex flex-col hover:-translate-y-0.5',
            )}
        >
            {/* Cover Image */}
            <div
                className={cn(
                    'relative shrink-0 overflow-hidden bg-muted',
                    isList
                        ? 'aspect-[4/3] w-full sm:w-64'
                        : 'aspect-[4/3] w-full',
                )}
            >
                <button
                    type="button"
                    onClick={() => onSelectAd(ad)}
                    className="block size-full text-start"
                >
                    {coverImage ? (
                        <img
                            src={coverImage}
                            alt={ad.title}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex size-full items-center justify-center text-muted-foreground/50">
                            <ImageIcon className="size-10" />
                        </div>
                    )}
                </button>

                {/* Status Badges */}
                <div className="pointer-events-none absolute start-2.5 top-2.5 flex flex-wrap gap-1.5">
                    {ad.featured && (
                        <Badge className="gap-1 bg-amber-500 text-white">
                            <Sparkles className="size-3" />
                            {tFavorites('featured_badge')}
                        </Badge>
                    )}

                    <Badge
                        variant={ad.type === 'paid' ? 'default' : 'secondary'}
                    >
                        {ad.type === 'paid'
                            ? tFavorites('paid_badge')
                            : tFavorites('free_badge')}
                    </Badge>
                </div>

                {/* Remove Bookmark Button */}
                <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    disabled={isRemoving}
                    onClick={() => onRemove(ad.id)}
                    aria-label={tFavorites('remove_favorite')}
                    title={tFavorites('remove_favorite')}
                    className="absolute end-2.5 top-2.5 z-10 size-9 rounded-full bg-background/90 text-destructive shadow-md backdrop-blur-xs transition-colors hover:bg-destructive hover:text-white"
                >
                    {isRemoving ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <BookmarkMinus className="size-4" />
                    )}
                </Button>

                {/* Photos Count */}
                {imagesCount > 0 && (
                    <Badge
                        variant="secondary"
                        className="pointer-events-none absolute end-2.5 bottom-2.5 gap-1 bg-black/70 text-white"
                    >
                        <Images className="size-3" />
                        <span className="tabular-nums">{imagesCount}</span>
                    </Badge>
                )}
            </div>

            {/* Content */}
            <CardContent className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        {category && (
                            <Badge variant="outline" className="gap-1">
                                <Tag className="size-3 text-primary" />
                                {getHomeCategoryLabel(category, isArabic)}
                            </Badge>
                        )}

                        {place && (
                            <Badge variant="outline" className="gap-1">
                                <MapPin className="size-3 text-emerald-600 dark:text-emerald-400" />
                                {getHomePlaceLabel(place, isArabic)}
                            </Badge>
                        )}

                        {savedDate && (
                            <Badge
                                variant="secondary"
                                className="gap-1 bg-muted/70 text-muted-foreground"
                            >
                                <Calendar className="size-3" />
                                {tFavorites('saved_on', { date: savedDate })}
                            </Badge>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelectAd(ad)}
                        className="line-clamp-2 text-start text-base font-bold text-foreground transition-colors hover:text-primary"
                    >
                        {ad.title}
                    </button>

                    <p className="text-lg font-extrabold text-primary tabular-nums">
                        {formatAdPrice(ad.price, tFavorites('negotiable'))}
                    </p>

                    {ad.description && (
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {ad.description}
                        </p>
                    )}
                </div>

                <div className="space-y-3 border-t border-border/60 pt-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="truncate font-medium text-foreground">
                            {ad.name || ad.reference_number || '-'}
                        </span>

                        <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                            <Eye className="size-3.5" />
                            {tFavorites('views_count', { count: ad.views })}
                        </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {ad.phone && (
                            <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="h-8 flex-1 gap-1.5 text-xs"
                            >
                                <a href={`tel:${ad.phone}`}>
                                    <Phone className="size-3.5" />
                                    {tFavorites('call')}
                                </a>
                            </Button>
                        )}

                        {ad.whatsup && (
                            <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="h-8 flex-1 gap-1.5 border-emerald-500/30 text-xs text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
                            >
                                <a
                                    href={`https://wa.me/${ad.whatsup.replace(/[^0-9+]/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MessageCircle className="size-3.5" />
                                    {tFavorites('whatsapp')}
                                </a>
                            </Button>
                        )}

                        <Button
                            type="button"
                            size="sm"
                            onClick={() => onSelectAd(ad)}
                            className="h-8 flex-1 text-xs"
                        >
                            {tFavorites('view_details')}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
