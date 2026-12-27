import { MapPin, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import { getHomePlaceLabel, type HomePlace } from './home-types';

interface HomePlacesSectionProps {
    places: HomePlace[];
    isLoading: boolean;
    isError: boolean;
    onRetry: () => void;
    selectedPlaceId: number | null;
    onSelectPlace: (placeId: number | null) => void;
}

export default function HomePlacesSection({
    places,
    isLoading,
    isError,
    onRetry,
    selectedPlaceId,
    onSelectPlace,
}: HomePlacesSectionProps) {
    const { isArabic, tHome } = useTranslations();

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

            {isLoading ? (
                <div className="flex gap-3 overflow-x-auto pb-1">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton
                            key={index}
                            className="h-16 w-44 shrink-0 rounded-xl"
                        />
                    ))}
                </div>
            ) : isError ? (
                <div className="flex items-center justify-between rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                    <span>{tHome('places_error')}</span>
                    <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={onRetry}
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
                        onClick={() => onSelectPlace(null)}
                        className={cn(
                            'flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all',
                            selectedPlaceId === null
                                ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                                : 'border-gray-200/80 bg-white hover:border-primary/40 hover:bg-muted/40 dark:border-gray-800 dark:bg-gray-900',
                        )}
                    >
                        <div
                            className={cn(
                                'flex size-9 items-center justify-center rounded-lg',
                                selectedPlaceId === null
                                    ? 'bg-white/20 text-white'
                                    : 'bg-primary/10 text-primary',
                            )}
                        >
                            <MapPin className="size-4" />
                        </div>
                        <span className="text-sm font-semibold">
                            {tHome('all_places')}
                        </span>
                    </button>

                    {places.map((place) => {
                        const isSelected = selectedPlaceId === place.id;
                        const label = getHomePlaceLabel(place, isArabic);

                        return (
                            <button
                                key={place.id}
                                type="button"
                                onClick={() =>
                                    onSelectPlace(isSelected ? null : place.id)
                                }
                                className={cn(
                                    'flex min-w-44 shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all',
                                    isSelected
                                        ? 'border-primary bg-primary text-primary-foreground shadow-xs'
                                        : 'border-gray-200/80 bg-white hover:border-primary/40 hover:bg-muted/40 dark:border-gray-800 dark:bg-gray-900',
                                )}
                            >
                                <div
                                    className={cn(
                                        'flex size-9 shrink-0 items-center justify-center rounded-lg',
                                        isSelected
                                            ? 'bg-white/20 text-white'
                                            : 'bg-primary/10 text-primary',
                                    )}
                                >
                                    <MapPin className="size-4" />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">
                                        {label}
                                    </p>
                                    {place.address && (
                                        <p
                                            className={cn(
                                                'max-w-44 truncate text-xs',
                                                isSelected
                                                    ? 'text-primary-foreground/80'
                                                    : 'text-muted-foreground',
                                            )}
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
