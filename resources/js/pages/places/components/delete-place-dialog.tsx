import { router } from '@inertiajs/react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { destroy } from '@/actions/App/Http/Controllers/web/PlaceController';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import useTranslations from '@/hooks/use-translations';
import { getPlaceDisplayName, type Place } from './place-types';

interface DeletePlaceDialogProps {
    place: Place | null;
    onOpenChange: (open: boolean) => void;
}

export default function DeletePlaceDialog({
    place,
    onOpenChange,
}: DeletePlaceDialogProps) {
    const { tPlaces, isArabic } = useTranslations();
    const [deleting, setDeleting] = useState(false);

    const placeName = place ? getPlaceDisplayName(place, isArabic).primary : '';

    const handleConfirmDelete = () => {
        if (!place) {
            return;
        }

        setDeleting(true);
        router.delete(destroy.url(place.id), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success(tPlaces('place_deleted'));
                onOpenChange(false);
            },
            onError: () => {
                toast.error(tPlaces('place_delete_error'));
            },
            onFinish: () => {
                setDeleting(false);
            },
        });
    };

    return (
        <Dialog open={place !== null} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader className="text-start sm:text-start">
                    <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                        <AlertTriangle className="size-5" />
                    </div>

                    <DialogTitle>{tPlaces('confirm_delete_title')}</DialogTitle>

                    <DialogDescription>
                        {tPlaces('confirm_delete_description', {
                            name: placeName,
                        })}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="pt-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={deleting}
                    >
                        {tPlaces('cancel')}
                    </Button>

                    <Button
                        type="button"
                        variant="destructive"
                        onClick={handleConfirmDelete}
                        disabled={deleting}
                    >
                        {deleting && (
                            <Loader2 className="size-4 animate-spin" />
                        )}
                        {deleting ? tPlaces('deleting') : tPlaces('delete')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
