import useTranslations from '@/hooks/use-translations'
import { RefreshCw } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'

export default function AdsError() {
    const {tHome}=useTranslations()
  return (
    <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-4 text-sm text-destructive">
                        <span>{tHome('ads_error')}</span>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            // onClick={onRetry}
                            className="gap-1.5"
                        >
                            <RefreshCw className="size-3.5" />
                            {tHome('retry')}
                        </Button>
                    </div>
  )
}
