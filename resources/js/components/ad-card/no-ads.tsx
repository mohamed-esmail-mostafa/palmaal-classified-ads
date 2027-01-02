import useTranslations from '@/hooks/use-translations'
import { SearchX } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

export default function NoAds() {
    const { tHome } = useTranslations()
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center dark:border-gray-800 dark:bg-gray-900">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <SearchX className="size-6" />
            </div>
            <h3 className="text-base font-semibold text-foreground">
                {tHome('empty_ads_title')}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                {tHome('empty_ads_description')}
            </p>
            {/* {hasActiveFilters && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onResetFilters}
                                className="mt-4"
                            >
                                {tHome('reset_filters')}
                            </Button>
                        )} */}
        </div>
    )
}
