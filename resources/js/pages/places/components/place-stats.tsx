import { Compass, MapPin, MapPinned } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import { hasCoordinates, type Place } from './place-types';

interface PlaceStatsProps {
    places: Place[];
}

export default function PlaceStats({ places }: PlaceStatsProps) {
    const { tPlaces } = useTranslations();

    const totalPlaces = places.length;
    const mappedPlaces = places.filter(hasCoordinates).length;
    const placesWithAddress = places.filter((place) =>
        Boolean(place.address?.trim()),
    ).length;

    const stats = [
        {
            key: 'total',
            label: tPlaces('stats_total'),
            value: totalPlaces,
            icon: MapPinned,
            accentClass:
                'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary',
        },
        {
            key: 'mapped',
            label: tPlaces('stats_with_coordinates'),
            value: mappedPlaces,
            icon: Compass,
            accentClass:
                'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
        },
        {
            key: 'address',
            label: tPlaces('stats_with_address'),
            value: placesWithAddress,
            icon: MapPin,
            accentClass:
                'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
        },
    ];

    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.key}
                        className="border-gray-200/80 py-4 shadow-xs dark:border-gray-800"
                    >
                        <CardContent className="flex items-center justify-between gap-4 px-5">
                            <div className="space-y-1">
                                <p className="text-xs font-medium text-muted-foreground">
                                    {stat.label}
                                </p>
                                <p className="text-2xl font-bold tracking-tight tabular-nums">
                                    {stat.value}
                                </p>
                            </div>

                            <div
                                className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.accentClass}`}
                            >
                                <Icon className="size-5" />
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
