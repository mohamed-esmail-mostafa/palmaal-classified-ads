import { Ad } from '@/types/ad'
import React from 'react'

export default function AdTitle({ ad }: { ad: Ad }) {
    return (
        <button
            type="button"
            // onClick={() => onSelectAd(ad)}
            className="line-clamp-2 text-start text-base font-bold text-foreground transition-colors hover:text-primary"
        >
            {ad.title}
        </button>
    )
}
