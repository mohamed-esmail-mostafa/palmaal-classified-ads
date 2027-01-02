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
import axios from 'axios';
import { useState } from 'react';
import { getDeviceId } from '@/lib/device-id';
import { toast } from 'sonner';
import { Ad } from '@/types/ad';
import AdActionsBtn from './ad-actions-btn';
import AdDescription from './ad-description';
import AdTitle from './ad-title';
import AdPrice from './ad-price';
import AdViews from './ad-views';
import AdDetailsDialog from './ad-details-dialog';


export default function AdCard({ ad }: { ad: Ad }) {
    const [showDialogDetails, setDialogDetails] = useState(false)
    const [adDetails, setAdDetails] = useState<Ad | null>(null)
    const { isArabic, tHome } = useTranslations();
    const coverImage = ad.images?.[0]?.image ?? null;
    const imagesCount = ad.images?.length ?? 0;
    const [favorite, setFavorite] = useState(false);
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
        <>
            <Card className="group flex flex-col overflow-hidden border-gray-200/80 py-0 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800">
                <button
                    type="button"
                    // onClick={() => onSelectAd(ad)}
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

                

                <CardContent className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div className="space-y-2">
                        <div className="flex flex-wrap justify-between items-center gap-1.5 text-[11px]">
                           <div>
                             {ad?.category && (
                                <Badge variant="outline" className="gap-1">
                                    <Tag className="size-3 text-primary" />
                                    {isArabic ? ad.category.title_ar : ad.category.title_en}
                                </Badge>
                            )}

                            {ad?.place && (
                                <Badge variant="outline" className="gap-1">
                                    <MapPin className="size-3 text-emerald-600 dark:text-emerald-400" />
                                    {isArabic ? ad.place.name_ar : ad.place.name_ar}
                                </Badge>
                            )}
                           </div>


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
                                    className={`size-4 transition-colors ${favorite
                                        ? 'fill-primary text-primary'
                                        : ''
                                        }`}
                                />
                            </Button>
                        </div>

                        <AdTitle ad={ad} />
                        <AdPrice ad={ad} />
                        <AdDescription ad={ad} />
                    </div>

                    <div className="space-y-3 border-t border-gray-100 pt-3 dark:border-gray-800">
                        <AdViews ad={ad} />
                        <AdActionsBtn
                            ad={ad}
                            setDialogDetails={setDialogDetails}

                            setAdDetails={setAdDetails}

                        />
                    </div>
                </CardContent>
            </Card>


            <AdDetailsDialog
                showDialogDetails={showDialogDetails}
                setDialogDetails={setDialogDetails}
                adDetails={adDetails}

            />
        </>
    )
}
