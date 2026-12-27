import { Head } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import PageHeader from '@/components/page-header';
import { Button } from '@/components/ui/button';
import useTranslations from '@/hooks/use-translations';
import AdminLayout from '@/layouts/admin-layout';
import DeletePlaceDialog from './components/delete-place-dialog';
import PlaceFormDialog from './components/place-form-dialog';
import PlaceStats from './components/place-stats';
import PlaceTable from './components/place-table';
import PlaceToolbar from './components/place-toolbar';
import {
    hasCoordinates,
    type Place,
    type PlaceFilter,
} from './components/place-types';

interface PlacesPageProps {
    places: Place[];
}

export default function PlacesPage({ places }: PlacesPageProps) {
    const { tPlaces } = useTranslations();

    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState<PlaceFilter>('all');
    const [formOpen, setFormOpen] = useState(false);
    const [editingPlace, setEditingPlace] = useState<Place | null>(null);
    const [deletingPlace, setDeletingPlace] = useState<Place | null>(null);

    const filteredPlaces = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return places.filter((place) => {
            if (filter === 'mapped' && !hasCoordinates(place)) {
                return false;
            }

            if (filter === 'unmapped' && hasCoordinates(place)) {
                return false;
            }

            if (!query) {
                return true;
            }

            const searchableValues = [
                place.name_en,
                place.name_ar,
                place.slug,
                place.address,
                place.description,
            ];

            return searchableValues.some((value) =>
                value?.toLowerCase().includes(query),
            );
        });
    }, [places, searchQuery, filter]);

    const openCreateDialog = () => {
        setEditingPlace(null);
        setFormOpen(true);
    };

    const openEditDialog = (place: Place) => {
        setEditingPlace(place);
        setFormOpen(true);
    };

    const handleFormOpenChange = (open: boolean) => {
        setFormOpen(open);
        if (!open) {
            setEditingPlace(null);
        }
    };

    const handleDeleteOpenChange = (open: boolean) => {
        if (!open) {
            setDeletingPlace(null);
        }
    };

    const resetFilters = () => {
        setSearchQuery('');
        setFilter('all');
    };

    return (
        <AdminLayout title={tPlaces('title')}>
            <Head title={tPlaces('title')} />

            <div className="space-y-6">
                <PageHeader
                    title={tPlaces('title')}
                    subtitle={tPlaces('subtitle')}
                >
                    <Button type="button" onClick={openCreateDialog}>
                        <Plus className="size-4" />
                        {tPlaces('add_place')}
                    </Button>
                </PageHeader>

                <PlaceStats places={places} />

                <PlaceToolbar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    filter={filter}
                    onFilterChange={setFilter}
                    filteredCount={filteredPlaces.length}
                />

                <PlaceTable
                    places={filteredPlaces}
                    hasAnyPlaces={places.length > 0}
                    onEdit={openEditDialog}
                    onDelete={setDeletingPlace}
                    onCreate={openCreateDialog}
                    onResetFilters={resetFilters}
                />
            </div>

            <PlaceFormDialog
                open={formOpen}
                onOpenChange={handleFormOpenChange}
                editingPlace={editingPlace}
            />

            <DeletePlaceDialog
                place={deletingPlace}
                onOpenChange={handleDeleteOpenChange}
            />
        </AdminLayout>
    );
}
