import useEmblaCarousel from 'embla-carousel-react';
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    ImageIcon,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    ShieldCheck,
    Sparkles,
    Tag,
    User,
} from 'lucide-react';
import { useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useTranslations from '@/hooks/use-translations';
import {
    formatAdminAdPrice,
    getAdminAdCategoryName,
    getAdminAdPlaceName,
    type AdminAd,
} from './admin-ad-types';

interface AdminAdPreviewDialogProps {
    ad: AdminAd | null;
    onOpenChange: (open: boolean) => void;
    onEdit: (ad: AdminAd) => void;
}

export default function AdminAdPreviewDialog({
    ad,
    onOpenChange,
    onEdit,
}: AdminAdPreviewDialogProps) {
    const { isArabic, tAds } = useTranslations();

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        direction: isArabic ? 'rtl' : 'ltr',
    });

    useEffect(() => {
        if (ad && emblaApi) {
            emblaApi.reInit();
            emblaApi.scrollTo(0, true);
        }
    }, [ad, emblaApi]);

    if (!ad) {
        return null;
    }

    const images = ad.images ?? [];
    const categoryName = getAdminAdCategoryName(ad, isArabic);
    const placeName = getAdminAdPlaceName(ad, isArabic);

    return (
        <Dialog open={Boolean(ad)} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader className="text-start sm:text-start">
                    <div className="flex flex-wrap items-center gap-2">
                        {ad.featured && (
                            <Badge className="gap-1 bg-amber-500 text-white">
                                <Sparkles className="size-3" />
                                {tAds('featured')}
                            </Badge>
                        )}
                        <Badge
                            variant={
                                ad.type === 'paid' ? 'default' : 'secondary'
                            }
                        >
                            {ad.type === 'paid'
                                ? tAds('filter_type_paid')
                                : tAds('filter_type_free')}
                        </Badge>
                        {ad.reference_number && (
                            <Badge
                                variant="outline"
                                dir="ltr"
                                className="font-mono text-xs"
                            >
                                {tAds('reference')}: {ad.reference_number}
                            </Badge>
                        )}
                    </div>

                    <DialogTitle className="pt-1 text-xl">
                        {ad.title}
                    </DialogTitle>

                    <DialogDescription className="flex flex-wrap items-center gap-3 pt-1">
                        {categoryName && (
                            <span className="inline-flex items-center gap-1">
                                <Tag className="size-3.5 text-primary" />
                                {categoryName}
                            </span>
                        )}
                        {placeName && (
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="size-3.5 text-emerald-600" />
                                {placeName}
                            </span>
                        )}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                            <Eye className="size-3.5" />
                            {tAds('views_count', { count: ad.views })}
                        </span>
                    </DialogDescription>
                </DialogHeader>

                {/* Gallery */}
                <div className="relative overflow-hidden rounded-xl border border-gray-200/80 bg-muted dark:border-gray-800">
                    {images.length > 0 ? (
                        <>
                            <div ref={emblaRef} className="overflow-hidden">
                                <div className="flex">
                                    {images.map((item) => (
                                        <div
                                            key={item.id}
                                            className="min-w-0 flex-[0_0_100%]"
                                        >
                                            <img
                                                src={item.image ?? ''}
                                                alt={ad.title}
                                                className="aspect-video w-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => emblaApi?.scrollPrev()}
                                        className="absolute start-2.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75"
                                    >
                                        {isArabic ? (
                                            <ChevronRight className="size-4" />
                                        ) : (
                                            <ChevronLeft className="size-4" />
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => emblaApi?.scrollNext()}
                                        className="absolute end-2.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75"
                                    >
                                        {isArabic ? (
                                            <ChevronLeft className="size-4" />
                                        ) : (
                                            <ChevronRight className="size-4" />
                                        )}
                                    </button>
                                </>
                            )}
                        </>
                    ) : (
                        <div className="flex aspect-video items-center justify-center text-muted-foreground/50">
                            <ImageIcon className="size-12" />
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-xl bg-primary/5 px-4 py-3">
                        <span className="text-lg font-extrabold text-primary tabular-nums">
                            {formatAdminAdPrice(ad.price, tAds('negotiable'))}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {tAds('photos_count', { count: images.length })}
                        </span>
                    </div>

                    {ad.reason && (
                        <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive">
                            <strong>{tAds('rejection_reason')}:</strong>{' '}
                            {ad.reason}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <h4 className="text-sm font-semibold text-foreground">
                            {tAds('description')}
                        </h4>
                        <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                            {ad.description || '-'}
                        </p>
                    </div>

                    <div className="space-y-3 rounded-xl border border-gray-200/80 p-4 dark:border-gray-800">
                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            {ad.name && (
                                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                                    <User className="size-3.5 text-primary" />
                                    {ad.name}
                                </span>
                            )}
                            {ad.email && (
                                <span
                                    dir="ltr"
                                    className="inline-flex items-center gap-1.5"
                                >
                                    <Mail className="size-3.5" />
                                    {ad.email}
                                </span>
                            )}
                            {ad.browser_id && (
                                <span
                                    dir="ltr"
                                    className="inline-flex items-center gap-1.5 font-mono"
                                >
                                    <ShieldCheck className="size-3.5 text-primary" />
                                    {ad.browser_id}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {ad.phone && (
                                <Button
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    className="gap-1.5"
                                >
                                    <a href={`tel:${ad.phone}`}>
                                        <Phone className="size-4" />
                                        <span dir="ltr">{ad.phone}</span>
                                    </a>
                                </Button>
                            )}

                            {ad.whatsup && (
                                <Button
                                    asChild
                                    size="sm"
                                    className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                                >
                                    <a
                                        href={`https://wa.me/${ad.whatsup.replace(/[^0-9+]/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle className="size-4" />
                                        <span>{tAds('whatsapp')}</span>
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                <DialogFooter className="pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                    >
                        {tAds('close')}
                    </Button>

                    <Button
                        type="button"
                        onClick={() => {
                            onOpenChange(false);
                            onEdit(ad);
                        }}
                    >
                        {tAds('moderate_ad')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
