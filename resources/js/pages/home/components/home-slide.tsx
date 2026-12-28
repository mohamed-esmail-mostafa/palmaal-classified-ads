import { Button } from '@/components/ui/button'
import useTranslations from '@/hooks/use-translations'
import { Banner } from '@/pages/banners/components/banner-types'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import React from 'react'

export default function HomeSlide({ slide }: { slide: Banner }) {
    const { isArabic } = useTranslations()
    return (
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
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-black/10" />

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
    )
}
