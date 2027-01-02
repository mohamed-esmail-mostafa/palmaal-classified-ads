import { Ad } from '@/types/ad'
import React from 'react'

export default function AdDescription({ ad }: { ad: Ad }) {
    return (
        <div>
            {ad.description && (
                <p className="line-clamp-2 text-xs text-muted-foreground">
                    {ad.description}
                </p>
            )}
        </div>
    )
}
