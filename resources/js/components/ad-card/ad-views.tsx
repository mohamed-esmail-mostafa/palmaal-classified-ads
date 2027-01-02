import useTranslations from '@/hooks/use-translations'
import { Ad } from '@/types/ad'
import { Eye } from 'lucide-react'
import React from 'react'

export default function AdViews({ ad }: { ad: Ad }) {
    const { tHome } = useTranslations()
    return (
        <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="truncate font-medium text-foreground">
                {ad.name || ad.reference_number || '-'}
            </span>

            <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                <Eye className="size-3.5" />
                {tHome('views_count', { count: ad.views })}
            </span>
        </div>
    )
}
