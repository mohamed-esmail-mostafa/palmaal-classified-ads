import { MapPin, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { getHomePlaceLabel, type HomePlace } from './home-types';
import usePlaces from '@/hooks/places/use-places';


export default function HomePlacesSection() {
    const { isArabic, tHome } = useTranslations();
    const { places, placesLoading, placesIsError, placesRefetch } = usePlaces();
    return (
        <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground">
                        {tHome('places_title')}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {tHome('places_subtitle')}
                    </p>
                </div>
            </div>

            {placesLoading ? (
                <div className="flex gap-3 overflow-x-auto pb-1">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-16 w-44 shrink-0 rounded-xl"
                        />
                    ))}
                </div>
            ) : placesIsError ? (
                <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    <span>{tHome('places_error')}</span>
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={()=>placesRefetch()}
                        className="gap-1.5"
                    >
                        <RefreshCw className="size-3.5" />
                        {tHome('retry')}
                    </Button>
                </div>
            ) : (
                <div className="flex gap-3 overflow-x-auto pb-1">
                    <button
                        type="button"
                        
                        className='flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all'
                    >
                        <div
                            className='flex size-9 items-center justify-center rounded-lg'
                        >
                            <MapPin className="size-4" />
                        </div>
                        <span className="text-sm font-semibold">
                            {tHome('all_places')}
                        </span>
                    </button>

                    {places.map((place:any) => {
                       
                        const label = getHomePlaceLabel(place, isArabic);

                        return (
                            <button
                                key={place.id}
                                type="button"
                               
                                className='flex min-w-44 shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all'
                            >
                                <div
                                    className='flex size-9 shrink-0 items-center justify-center rounded-lg'
                                >
                                    <MapPin className="size-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">
                                        {label}
                                    </p>
                                    {place.address && (
                                        <p
                                            className='max-w-44 truncate text-xs'
                                        >
                                            {place.address}
                                        </p>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </section>
    );
}
