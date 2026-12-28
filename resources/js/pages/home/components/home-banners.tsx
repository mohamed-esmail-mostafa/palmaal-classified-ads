
import { Link } from '@inertiajs/react';
import useEmblaCarousel from 'embla-carousel-react';
import {
    ArrowLeft,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Compass,
    Plus,
    Sparkles,
    Zap,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { createAdPage } from '@/actions/App/Http/Controllers/web/AdController';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import useBanners from '@/hooks/banners/use-banners';
import { cn } from '@/lib/utils';
import { Banner } from '@/pages/banners/components/banner-types';

export default function HomeBanners() {
    const { isArabic, tHome } = useTranslations();
    const { banners = [] } = useBanners();

    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const defaultSlides = [
        {
            key: 'guest-post',
            badge: tHome('banner_1_badge'),
            title: tHome('banner_1_title'),
            subtitle: tHome('banner_1_subtitle'),
            cta: tHome('banner_1_cta'),
            href: createAdPage.url(),
            icon: Zap,
            gradient:
                'from-slate-900 via-primary to-slate-800',
        },
        {
            key: 'local-discovery',
            badge: tHome('banner_2_badge'),
            title: tHome('banner_2_title'),
            subtitle: tHome('banner_2_subtitle'),
            cta: tHome('banner_2_cta'),
            href: '#ads-section',
            icon: Compass,
            gradient:
                'from-emerald-900 via-teal-800 to-slate-900',
        },
        {
            key: 'promoted',
            badge: tHome('banner_3_badge'),
            title: tHome('banner_3_title'),
            subtitle: tHome('banner_3_subtitle'),
            cta: tHome('banner_3_cta'),
            href: createAdPage.url(),
            icon: Sparkles,
            gradient:
                'from-indigo-950 via-blue-900 to-slate-900',
        },
    ];

    // Only active database banners
    const activeBanners = useMemo(
        () =>
            banners
                .filter((banner: Banner) => banner.is_active)
                .sort(
                    (a: Banner, b: Banner) =>
                        a.sort_order - b.sort_order,
                ),
        [banners],
    );

    const hasBanners = activeBanners.length > 0;

    // Use database banners or default slides
    const slides = hasBanners ? activeBanners : defaultSlides;

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: slides.length > 1,
        direction: isArabic ? 'rtl' : 'ltr',
    });

    const onSelect = useCallback(() => {
        if (!emblaApi) return;

        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;

        onSelect();

        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);

        return () => {
            emblaApi.off('select', onSelect);
            emblaApi.off('reInit', onSelect);
        };
    }, [emblaApi, onSelect]);

    // Reinitialize when banners change
    useEffect(() => {
        emblaApi?.reInit();
        setSelectedIndex(0);
    }, [emblaApi, slides.length]);

    // Autoplay
    useEffect(() => {
        if (!emblaApi || isPaused || slides.length <= 1) return;

        const timer = window.setInterval(() => {
            emblaApi.scrollNext();
        }, 5000);

        return () => window.clearInterval(timer);
    }, [emblaApi, isPaused, slides.length]);

    const scrollPrev = () => emblaApi?.scrollPrev();
    const scrollNext = () => emblaApi?.scrollNext();
    const scrollTo = (index: number) => emblaApi?.scrollTo(index);

    return (
        <section
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden rounded-2xl border border-gray-200/80 shadow-sm dark:border-gray-800"
        >
            <div ref={emblaRef} className="overflow-hidden">
                <div className="flex">
                    {hasBanners
                        ? activeBanners.map((slide: Banner) => (
                              <div
                                  key={slide.id}
                                  className="min-w-0 flex-[0_0_100%]"
                              >
                                  <div
                                      className="relative flex min-h-64 flex-col justify-end overflow-hidden bg-cover bg-center p-6 text-white sm:min-h-72 sm:p-10 md:min-h-80"
                                      style={{
                                          backgroundImage: `url("${slide.image}")`,
                                      }}
                                  >
                                      {/* Dark overlay */}
                                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />

                                      <div className="relative z-10 max-w-2xl space-y-3 sm:space-y-4">
                                          <h2 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl">
                                              {slide.title}
                                          </h2>

                                          {slide.description && (
                                              <p className="max-w-xl text-sm text-white/85 sm:text-base">
                                                  {slide.description}
                                              </p>
                                          )}

                                          {slide.button_text &&
                                              slide.button_url && (
                                                  <div className="pt-3">
                                                      <Button
                                                          asChild
                                                          size="lg"
                                                          variant="secondary"
                                                          className="gap-2 rounded-full font-semibold"
                                                      >
                                                          <a
                                                              href={slide.button_url}
                                                          >
                                                              <span>
                                                                  {slide.button_text}
                                                              </span>

                                                              {isArabic ? (
                                                                  <ArrowLeft className="size-4" />
                                                              ) : (
                                                                  <ArrowRight className="size-4" />
                                                              )}
                                                          </a>
                                                      </Button>
                                                  </div>
                                              )}
                                      </div>
                                  </div>
                              </div>
                          ))
                        : defaultSlides.map((slide) => {
                              const Icon = slide.icon;
                              const isAnchor = slide.href.startsWith('#');

                              return (
                                  <div
                                      key={slide.key}
                                      className="min-w-0 flex-[0_0_100%]"
                                  >
                                      <div
                                          className={cn(
                                              'relative flex min-h-64 flex-col justify-between bg-gradient-to-br p-6 text-white sm:min-h-72 sm:p-10 md:min-h-80',
                                              slide.gradient,
                                          )}
                                      >
                                          <div className="pointer-events-none absolute -end-10 -bottom-10 opacity-10">
                                              <Icon className="size-64" />
                                          </div>

                                          <div className="relative z-10 max-w-2xl space-y-3 sm:space-y-4">
                                              <Badge className="gap-1.5 border border-white/20 bg-white/15 text-white backdrop-blur-xs hover:bg-white/20">
                                                  <Icon className="size-3.5" />
                                                  <span>{slide.badge}</span>
                                              </Badge>

                                              <h2 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl md:text-4xl">
                                                  {slide.title}
                                              </h2>

                                              <p className="max-w-xl text-sm text-white/80 sm:text-base">
                                                  {slide.subtitle}
                                              </p>
                                          </div>

                                          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
                                              <Button
                                                  asChild
                                                  size="lg"
                                                  variant="secondary"
                                                  className="gap-2 rounded-full font-semibold shadow-sm"
                                              >
                                                  {isAnchor ? (
                                                      <a href={slide.href}>
                                                          <span>{slide.cta}</span>
                                                          {isArabic ? (
                                                              <ArrowLeft className="size-4" />
                                                          ) : (
                                                              <ArrowRight className="size-4" />
                                                          )}
                                                      </a>
                                                  ) : (
                                                      <Link href={slide.href}>
                                                          <Plus className="size-4" />
                                                          <span>{slide.cta}</span>
                                                      </Link>
                                                  )}
                                              </Button>
                                          </div>
                                      </div>
                                  </div>
                              );
                          })}
                </div>
            </div>

            {/* Navigation */}
            {slides.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={scrollPrev}
                        aria-label={tHome('prev_slide')}
                        className="absolute start-3 top-1/2 z-20 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/55 sm:flex"
                    >
                        {isArabic ? (
                            <ChevronRight className="size-5" />
                        ) : (
                            <ChevronLeft className="size-5" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={scrollNext}
                        aria-label={tHome('next_slide')}
                        className="absolute end-3 top-1/2 z-20 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/55 sm:flex"
                    >
                        {isArabic ? (
                            <ChevronLeft className="size-5" />
                        ) : (
                            <ChevronRight className="size-5" />
                        )}
                    </button>

                    {/* Pagination */}
                    <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-2">
                        {slides.map((slide:any, index:any) => (
                            <button
                                key={hasBanners ? slide.id : slide.key}
                                type="button"
                                onClick={() => scrollTo(index)}
                                aria-label={tHome('go_to_slide', {
                                    number: index + 1,
                                })}
                                aria-current={
                                    selectedIndex === index
                                        ? 'true'
                                        : undefined
                                }
                                className={cn(
                                    'h-2 rounded-full transition-all',
                                    selectedIndex === index
                                        ? 'w-6 bg-white'
                                        : 'w-2 bg-white/45 hover:bg-white/75',
                                )}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
