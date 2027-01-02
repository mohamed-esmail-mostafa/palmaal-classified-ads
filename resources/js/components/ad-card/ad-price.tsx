import useTranslations from '@/hooks/use-translations';
import { formatAdPrice } from '@/pages/home/components/home-types';
import { Ad } from '@/types/ad'
import React from 'react'

export default function AdPrice({ ad }: { ad: Ad }) {
    const {  tHome } = useTranslations();
    return (
        <p className="text-lg font-extrabold text-primary tabular-nums">
            {formatAdPrice(ad.price, tHome('negotiable'))}
        </p>
    )
}
