import useTranslations from '@/hooks/use-translations'
import React, { useEffect, useState } from 'react'
import { router } from '@inertiajs/react'
import useSettings from '@/hooks/settings/use-settings'

export default function Loader() {
    const [loading, setLoading] = useState(false)
    const { tCommon } = useTranslations()

    useEffect(() => {
        const removeStart = router.on("start", () => {
            setLoading(true)
        })

        const removeFinish = router.on("finish", () => {
            setLoading(false)
        })

        return () => {
            removeStart()
            removeFinish()
        }
    }, [])

    if (!loading) return null;
    return (
        <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-9999 flex items-center justify-center
                       bg-background/40 backdrop-blur-[3px]"
        >
            <div className="flex flex-col items-center gap-4 rounded-2xl
                            border bg-card/95 px-10 py-8 shadow-xl
                            animate-in fade-in zoom-in-95 duration-200">

                <div className="relative flex h-16 w-16 items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4
                                    border-emerald-500/15" />

                    <div className="absolute inset-0 rounded-full border-4
                                    border-transparent border-t-primary
                                    animate-spin" />

                    {/* <HeartPulse
                        className="h-7 w-7 text-emerald-600"
                        strokeWidth={2}
                    /> */}
                    <img src={"/favicon.jpeg"} alt={"Palmaal"} />
                </div>

                <div className="space-y-1 text-center">
                    <p className="text-sm font-semibold text-foreground">
                        {tCommon("loading-page")}
                    </p>

                    <p className="text-xs text-muted-foreground">
                        {tCommon("please-wait")}
                    </p>
                </div>
            </div>
        </div>
    )
}
