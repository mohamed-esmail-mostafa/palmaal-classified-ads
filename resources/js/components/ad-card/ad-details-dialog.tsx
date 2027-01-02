import React, { useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'
import { Badge } from '../ui/badge'
import useTranslations from '@/hooks/use-translations'
import { ChevronLeft, ChevronRight, Eye, ImageIcon, Mail, MapPin, MessageCircle, Phone, Tag, User } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react';
import { formatAdPrice } from '@/pages/home/components/home-types'
import { Button } from '../ui/button'

export default function AdDetailsDialog({showDialogDetails,setDialogDetails,adDetails}:any) {
    
    const {tHome,isArabic}=useTranslations()
    const images = adDetails?.images ?? [];

     const [emblaRef, emblaApi] = useEmblaCarousel({
            loop: true,
            direction: isArabic ? 'rtl' : 'ltr',
        });
    
        useEffect(() => {
            if (adDetails && emblaApi) {
                emblaApi.reInit();
                emblaApi.scrollTo(0, true);
            }
        }, [adDetails, emblaApi]);

        if (!adDetails) return null;
  return (
    <Dialog open={Boolean(showDialogDetails)} onOpenChange={()=>setDialogDetails(false)}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader className="text-start sm:text-start">
                    <div className="flex flex-wrap items-center gap-2">
                        {adDetails.featured && (
                            <Badge className="gap-1 bg-amber-500 text-white">
                                
                                {tHome('featured_badge')}
                            </Badge>
                        )}
                        <Badge
                            variant={
                                adDetails.type === 'paid' ? 'default' : 'secondary'
                            }
                        >
                            {adDetails.type === 'paid'
                                ? tHome('paid_badge')
                                : tHome('free_badge')}
                        </Badge>
                        {adDetails.reference_number && (
                            <Badge
                                variant="outline"
                                dir="ltr"
                                className="font-mono text-xs"
                            >
                                {tHome('ad_reference')}: {adDetails.reference_number}
                            </Badge>
                        )}
                    </div>

                    <DialogTitle className="pt-1 text-xl">
                        {adDetails.title}
                    </DialogTitle>

                    <DialogDescription className="flex flex-wrap items-center gap-3 pt-1">
                        {adDetails.category && (
                            <span className="inline-flex items-center gap-1">
                                <Tag className="size-3.5 text-primary" />
                                {/* {getHomeCategoryLabel(category, isArabic)} */}
                            </span>
                        )}
                        {adDetails.place && (
                            <span className="inline-flex items-center gap-1">
                                <MapPin className="size-3.5 text-emerald-600" />
                                {/* {getHomePlaceLabel(place, isArabic)} */}
                            </span>
                        )}
                        <span className="inline-flex items-center gap-1 tabular-nums">
                            <Eye className="size-3.5" />
                            {tHome('views_count', { count: adDetails.views })}
                        </span>
                    </DialogDescription>
                </DialogHeader>

                {/* Gallery */}
                <div className="relative overflow-hidden rounded-xl border border-gray-200/80 bg-muted dark:border-gray-800">
                    {images?.length > 0 ? (
                        <>
                            <div ref={emblaRef} className="overflow-hidden">
                                <div className="flex">
                                    {images.map((item:any) => (
                                        <div
                                            key={item.id}
                                            className="min-w-0 flex-[0_0_100%]"
                                        >
                                            <img
                                                src={item.image ?? ''}
                                                alt={adDetails.title}
                                                className="aspect-video w-full object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {images?.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => emblaApi?.scrollPrev()}
                                        aria-label={tHome('prev_slide')}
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
                                        aria-label={tHome('next_slide')}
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

                {/* Price & Description */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between rounded-xl bg-primary/5 px-4 py-3">
                        <span className="text-lg font-extrabold text-primary tabular-nums">
                            {formatAdPrice(adDetails.price, tHome('negotiable'))}
                        </span>
                        <span className="text-xs text-muted-foreground">
                            {tHome('photos_count', { count: images.length })}
                        </span>
                    </div>

                    <div className="space-y-1.5">
                        <h4 className="text-sm font-semibold text-foreground">
                            {tHome('description_label')}
                        </h4>
                        <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
                            {adDetails.description || tHome('no_description')}
                        </p>
                    </div>

                    {/* Seller Info */}
                    <div className="space-y-3 rounded-xl border border-gray-200/80 p-4 dark:border-gray-800">
                        <h4 className="text-sm font-semibold text-foreground">
                            {tHome('seller_info')}
                        </h4>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                            {adDetails.name && (
                                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                                    <User className="size-3.5 text-primary" />
                                    {adDetails.name}
                                </span>
                            )}
                            {adDetails.email && (
                                <span
                                    dir="ltr"
                                    className="inline-flex items-center gap-1.5"
                                >
                                    <Mail className="size-3.5" />
                                    {adDetails.email}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {adDetails.phone && (
                                <Button
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    className="gap-1.5"
                                >
                                    <a href={`tel:${adDetails.phone}`}>
                                        <Phone className="size-4" />
                                        <span dir="ltr">{adDetails.phone}</span>
                                    </a>
                                </Button>
                            )}

                            {adDetails.whatsup && (
                                <Button
                                    asChild
                                    size="sm"
                                    className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                                >
                                    <a
                                        href={`https://wa.me/${adDetails.whatsup.replace(/[^0-9+]/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle className="size-4" />
                                        <span>{tHome('whatsapp')}</span>
                                    </a>
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
  )
}
