import React from 'react'
import { Button } from '../ui/button'
import { MessageCircle, Phone } from 'lucide-react'
import useTranslations from '@/hooks/use-translations'
import { Ad } from '@/types/ad'

export default function AdActionsBtn({ ad ,setDialogDetails,setAdDetails }: { ad: Ad , setDialogDetails:any , setAdDetails:any }) {
    const { tHome } = useTranslations()
    return (
        <div className="flex items-center gap-2">
            {ad.phone && (
                <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-8 flex-1 gap-1.5 text-xs"
                >
                    <a href={`tel:${ad.phone}`}>
                        <Phone className="size-3.5" />
                        {tHome('call')}
                    </a>
                </Button>
            )}

            {ad.whatsup && (
                <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="h-8 flex-1 gap-1.5 border-emerald-500/30 text-xs text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
                >
                    <a
                        href={`https://wa.me/${ad.whatsup.replace(/[^0-9+]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <MessageCircle className="size-3.5" />
                        {tHome('whatsapp')}
                    </a>
                </Button>
            )}

            <Button
                type="button"
                size="sm"
                // onClick={() => onSelectAd(ad)}
                onClick={()=>{
                    console.log("ad Add" ,ad)
                    setAdDetails(ad)
                    setDialogDetails(true)
                }}
                className="h-8 flex-1 text-xs"
            >
                {tHome('view_details')}
            </Button>
        </div>
    )
}
