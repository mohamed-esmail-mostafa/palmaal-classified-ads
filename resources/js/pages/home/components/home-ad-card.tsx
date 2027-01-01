import {
    Bookmark,
    Eye,
    ImageIcon,
    Images,
    MapPin,
    MessageCircle,
    Phone,
    Save,
    SaveIcon,
    SaveOff,
    Sparkles,
    Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import {
    formatAdPrice,
    getHomeCategoryLabel,
    getHomePlaceLabel,
    type HomeAd,
    type HomeCategory,
    type HomePlace,
} from './home-types';
import axios from 'axios';
import { useState } from 'react';
import { getDeviceId } from '@/lib/device-id';
import { toast } from 'sonner';

interface HomeAdCardProps {
    ad: HomeAd;
    category?: HomeCategory;
    place?: HomePlace;
    onSelectAd: (ad: HomeAd) => void;
    isFavorite?: boolean;
}

export default function HomeAdCard({
    ad,
    category,
    place,
    onSelectAd,
    isFavorite = false,
}: HomeAdCardProps) {
    const { isArabic, tHome } = useTranslations();
    const coverImage = ad.images?.[0]?.image ?? null;
    const imagesCount = ad.images?.length ?? 0;

    const [favorite, setFavorite] = useState(isFavorite);
    const [favoriteLoading, setFavoriteLoading] = useState(false);

   const addAddtoFav = async () => {
        if (favoriteLoading) return;

        setFavoriteLoading(true);

        try {
            const response = await axios.post(
                `/api/favorites/${ad.id}`,
                {},
                {
                    headers: {
                        'X-Device-Id': getDeviceId(),
                    },
                }
            );

            setFavorite(true);

          

            toast.success(tHome('favorite_added'),);

        } catch (error: any) {
            toast.error(tHome('favorite_error'),);
        } finally {
            setFavoriteLoading(false);
        }
    };


    return (
        <Card className="group flex flex-col overflow-hidden border-gray-200/80 py-0 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800">
            <button
                type="button"
                onClick={() => onSelectAd(ad)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-muted text-start"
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

               

                <div className="absolute start-2.5 top-2.5 flex flex-wrap gap-1.5">
                    {ad.featured && (
                        <Badge className="gap-1 bg-amber-500 text-white hover:bg-amber-600">
                            <Sparkles className="size-3" />
                            {tHome('featured_badge')}
                        </Badge>
                    )}

                    <Badge
                        variant={ad.type === 'paid' ? 'default' : 'secondary'}
                    >
                        {ad.type === 'paid'
                            ? tHome('paid_badge')
                            : tHome('free_badge')}
                    </Badge>
                </div>

                {imagesCount > 0 && (
                    <Badge
                        variant="secondary"
                        className="absolute end-2.5 bottom-2.5 gap-1 bg-black/70 text-white hover:bg-black/80"
                    >
                        <Images className="size-3" />
                        <span className="tabular-nums">{imagesCount}</span>
                    </Badge>
                )}
            </button>

                <div className="absolute inset-e-3 top-3 z-10">

                <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    disabled={favoriteLoading}
                    onClick={addAddtoFav}
                    aria-label={tHome('add_to_favorites')}
                    className="size-9 rounded-full shadow-md"
                >
                    <Bookmark
                        className={`size-4 transition-colors ${
                            favorite
                                ? 'fill-primary text-primary'
                                : ''
                        }`}
                    />
                </Button>

            </div>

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
                    </div>

                    <button
                        type="button"
                        onClick={() => onSelectAd(ad)}
                        className="line-clamp-2 text-start text-base font-bold text-foreground transition-colors hover:text-primary"
                    >
                        {ad.title}
                    </button>

                    <p className="text-lg font-extrabold text-primary tabular-nums">
                        {formatAdPrice(ad.price, tHome('negotiable'))}
                    </p>

                    {ad.description && (
                        <p className="line-clamp-2 text-xs text-muted-foreground">
                            {ad.description}
                        </p>
                    )}
                </div>

                <div className="space-y-3 border-t border-gray-100 pt-3 dark:border-gray-800">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="truncate font-medium text-foreground">
                            {ad.name || ad.reference_number || '-'}
                        </span>

                        <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                            <Eye className="size-3.5" />
                            {tHome('views_count', { count: ad.views })}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        {ad.phone && (
                            <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="h-8 flex-1 gap-1.5 text-xs"
                            >
                                <a href={`tel:${ad.phone}`}>
                                    <Phone className="size-3.5" />
                                    {tHome('call')}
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
                                    {tHome('whatsapp')}
                                </a>
                            </Button>
                        )}

                        <Button
                            type="button"
                            size="sm"
                            onClick={() => onSelectAd(ad)}
                            className="h-8 flex-1 text-xs"
                        >
                            {tHome('view_details')}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
