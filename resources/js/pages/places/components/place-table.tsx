import {
    ExternalLink,
    MapPin,
    MapPinned,
    Pencil,
    Plus,
    SearchX,
    Trash2,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import useTranslations from '@/hooks/use-translations';
import {
    getGoogleMapsUrl,
    getPlaceDisplayName,
    hasCoordinates,
    type Place,
} from './place-types';

interface PlaceTableProps {
    places: Place[];
    hasAnyPlaces: boolean;
    onEdit: (place: Place) => void;
    onDelete: (place: Place) => void;
    onCreate: () => void;
    onResetFilters: () => void;
}

export default function PlaceTable({
    places,
    hasAnyPlaces,
    onEdit,
    onDelete,
    onCreate,
    onResetFilters,
}: PlaceTableProps) {
    const { tPlaces, isArabic } = useTranslations();

    if (places.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center shadow-xs dark:border-gray-800 dark:bg-gray-900">
                <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {hasAnyPlaces ? (
                        <SearchX className="size-6" />
                    ) : (
                        <MapPinned className="size-6" />
                    )}
                </div>

                <h3 className="text-base font-semibold text-foreground">
                    {hasAnyPlaces
                        ? tPlaces('no_results_title')
                        : tPlaces('empty_title')}
                </h3>

                <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                    {hasAnyPlaces
                        ? tPlaces('no_results_description')
                        : tPlaces('empty_description')}
                </p>

                <div className="mt-5">
                    {hasAnyPlaces ? (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onResetFilters}
                        >
                            {tPlaces('clear_search')}
                        </Button>
                    ) : (
                        <Button type="button" onClick={onCreate}>
                            <Plus className="size-4" />
                            {tPlaces('add_place')}
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>{tPlaces('place')}</TableHead>
                    <TableHead>{tPlaces('description')}</TableHead>
                    <TableHead>{tPlaces('address')}</TableHead>
                    <TableHead>{tPlaces('coordinates')}</TableHead>
                    <TableHead className="text-end">
                        {tPlaces('actions')}
                    </TableHead>
                </TableRow>
            </TableHeader>

            <TableBody>
                {places.map((place) => {
                    const { primary, secondary } = getPlaceDisplayName(
                        place,
                        isArabic,
                    );
                    const mapped = hasCoordinates(place);

                    return (
                        <TableRow key={place.id}>
                            <TableCell className="min-w-48">
                                <div className="flex flex-col gap-1">
                                    <span className="font-semibold text-foreground">
                                        {primary}
                                    </span>

                                    {secondary && (
                                        <span className="text-xs text-muted-foreground">
                                            {secondary}
                                        </span>
                                    )}

                                    <Badge
                                        variant="outline"
                                        dir="ltr"
                                        className="w-fit font-mono text-[11px] text-muted-foreground"
                                    >
                                        {place.slug}
                                    </Badge>
                                </div>
                            </TableCell>

                            <TableCell className="max-w-64">
                                {place.description ? (
                                    <p className="line-clamp-2 text-sm text-muted-foreground">
                                        {place.description}
                                    </p>
                                ) : (
                                    <span className="text-xs text-muted-foreground/70">
                                        {tPlaces('no_description')}
                                    </span>
                                )}
                            </TableCell>

                            <TableCell className="max-w-56">
                                {place.address ? (
                                    <div className="flex items-start gap-1.5 text-sm">
                                        <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                                        <span className="line-clamp-2">
                                            {place.address}
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-xs text-muted-foreground/70">
                                        {tPlaces('no_address')}
                                    </span>
                                )}
                            </TableCell>

                            <TableCell className="whitespace-nowrap">
                                {mapped && place.latitude && place.longitude ? (
                                    <a
                                        href={getGoogleMapsUrl(
                                            place.latitude,
                                            place.longitude,
                                        )}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        dir="ltr"
                                        title={tPlaces('open_in_maps')}
                                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs text-emerald-700 transition-colors hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
                                    >
                                        <span>
                                            {place.latitude}, {place.longitude}
                                        </span>
                                        <ExternalLink className="size-3" />
                                    </a>
                                ) : (
                                    <Badge
                                        variant="secondary"
                                        className="text-xs font-normal text-muted-foreground"
                                    >
                                        {tPlaces('no_coordinates')}
                                    </Badge>
                                )}
                            </TableCell>

                            <TableCell>
                                <div className="flex items-center justify-end gap-2">
                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="outline"
                                        aria-label={tPlaces('edit')}
                                        title={tPlaces('edit')}
                                        onClick={() => onEdit(place)}
                                    >
                                        <Pencil className="size-4" />
                                    </Button>

                                    <Button
                                        type="button"
                                        size="icon"
                                        variant="destructive"
                                        aria-label={tPlaces('delete')}
                                        title={tPlaces('delete')}
                                        onClick={() => onDelete(place)}
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
}
