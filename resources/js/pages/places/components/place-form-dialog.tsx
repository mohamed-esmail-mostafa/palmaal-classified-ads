import { router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { LocateFixed, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
    store,
    update,
} from '@/actions/App/Http/Controllers/web/PlaceController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import {
    emptyPlaceFormValues,
    placeToFormValues,
    type Place,
    type PlaceFormValues,
} from './place-types';

interface PlaceFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingPlace: Place | null;
}

const isValidCoordinate = (
    value: string | undefined,
    min: number,
    max: number,
): boolean => {
    if (!value || value.trim() === '') {
        return true;
    }

    const numericValue = Number(value);
    return (
        Number.isFinite(numericValue) &&
        numericValue >= min &&
        numericValue <= max
    );
};

export default function PlaceFormDialog({
    open,
    onOpenChange,
    editingPlace,
}: PlaceFormDialogProps) {
    const { tPlaces } = useTranslations();
    const [locating, setLocating] = useState(false);

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tPlaces(error, { defaultValue: error });
    };

    const validationSchema = Yup.object({
        name_en: Yup.string()
            .max(255, 'max_255')
            .test('at-least-one-name', 'name_required', function (value) {
                const { name_ar } = this.parent as PlaceFormValues;
                return Boolean(value?.trim() || name_ar?.trim());
            }),
        name_ar: Yup.string()
            .max(255, 'max_255')
            .test('at-least-one-name', 'name_required', function (value) {
                const { name_en } = this.parent as PlaceFormValues;
                return Boolean(value?.trim() || name_en?.trim());
            }),
        description: Yup.string().max(255, 'max_255'),
        address: Yup.string().max(255, 'max_255'),
        latitude: Yup.string().test(
            'valid-latitude',
            'invalid_latitude',
            (value) => isValidCoordinate(value, -90, 90),
        ),
        longitude: Yup.string().test(
            'valid-longitude',
            'invalid_longitude',
            (value) => isValidCoordinate(value, -180, 180),
        ),
    });

    const formik = useFormik<PlaceFormValues>({
        initialValues: editingPlace
            ? placeToFormValues(editingPlace)
            : emptyPlaceFormValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
            const payload = {
                name_en: values.name_en.trim() || null,
                name_ar: values.name_ar.trim() || null,
                description: values.description.trim() || null,
                address: values.address.trim() || null,
                latitude: values.latitude.trim() || null,
                longitude: values.longitude.trim() || null,
            };

            const isEditing = editingPlace !== null;

            const options = {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(
                        tPlaces(isEditing ? 'place_updated' : 'place_created'),
                    );
                    resetForm({ values: emptyPlaceFormValues });
                    onOpenChange(false);
                },
                onError: (errors: Record<string, string>) => {
                    setErrors(errors);
                    toast.error(tPlaces('place_save_error'));
                },
                onFinish: () => {
                    setSubmitting(false);
                },
            };

            if (isEditing) {
                router.put(update.url(editingPlace.slug), payload, options);
            } else {
                router.post(store.url(), payload, options);
            }
        },
    });

    useEffect(() => {
        if (!open) {
            formik.resetForm({ values: emptyPlaceFormValues });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const handleUseCurrentLocation = () => {
        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            toast.error(tPlaces('geolocation_unsupported'));
            return;
        }

        setLocating(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                void formik.setFieldValue(
                    'latitude',
                    position.coords.latitude.toFixed(6),
                );
                void formik.setFieldValue(
                    'longitude',
                    position.coords.longitude.toFixed(6),
                );
                setLocating(false);
            },
            () => {
                setLocating(false);
                toast.error(tPlaces('geolocation_failed'));
            },
            { enableHighAccuracy: true, timeout: 10000 },
        );
    };

    const nameEnError =
        formik.touched.name_en || formik.submitCount > 0
            ? translateError(formik.errors.name_en)
            : undefined;
    const nameArError =
        formik.touched.name_ar || formik.submitCount > 0
            ? translateError(formik.errors.name_ar)
            : undefined;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader className="text-start sm:text-start">
                    <DialogTitle>
                        {editingPlace
                            ? tPlaces('edit_place')
                            : tPlaces('add_place')}
                    </DialogTitle>
                    <DialogDescription>
                        {tPlaces('form_description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name_en">
                                {tPlaces('name_en')}
                            </Label>
                            <Input
                                id="name_en"
                                name="name_en"
                                dir="ltr"
                                value={formik.values.name_en}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tPlaces('name_en_placeholder')}
                                aria-invalid={Boolean(nameEnError)}
                            />
                            <InputError message={nameEnError} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="name_ar">
                                {tPlaces('name_ar')}
                            </Label>
                            <Input
                                id="name_ar"
                                name="name_ar"
                                dir="rtl"
                                value={formik.values.name_ar}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tPlaces('name_ar_placeholder')}
                                aria-invalid={Boolean(nameArError)}
                            />
                            <InputError message={nameArError} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="address">{tPlaces('address')}</Label>
                        <Input
                            id="address"
                            name="address"
                            value={formik.values.address}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tPlaces('address_placeholder')}
                            aria-invalid={Boolean(
                                formik.touched.address && formik.errors.address,
                            )}
                        />
                        <InputError
                            message={
                                formik.touched.address
                                    ? translateError(formik.errors.address)
                                    : undefined
                            }
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-medium">
                                {tPlaces('coordinates')}
                            </span>

                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={handleUseCurrentLocation}
                                disabled={locating}
                                className="h-7 gap-1.5 px-2 text-xs text-primary"
                            >
                                {locating ? (
                                    <Loader2 className="size-3.5 animate-spin" />
                                ) : (
                                    <LocateFixed className="size-3.5" />
                                )}
                                {tPlaces('use_current_location')}
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                                <Label
                                    htmlFor="latitude"
                                    className="text-xs text-muted-foreground"
                                >
                                    {tPlaces('latitude')}
                                </Label>
                                <Input
                                    id="latitude"
                                    name="latitude"
                                    dir="ltr"
                                    inputMode="decimal"
                                    value={formik.values.latitude}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder={tPlaces(
                                        'latitude_placeholder',
                                    )}
                                    aria-invalid={Boolean(
                                        formik.touched.latitude &&
                                        formik.errors.latitude,
                                    )}
                                />
                                <InputError
                                    message={
                                        formik.touched.latitude
                                            ? translateError(
                                                  formik.errors.latitude,
                                              )
                                            : undefined
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label
                                    htmlFor="longitude"
                                    className="text-xs text-muted-foreground"
                                >
                                    {tPlaces('longitude')}
                                </Label>
                                <Input
                                    id="longitude"
                                    name="longitude"
                                    dir="ltr"
                                    inputMode="decimal"
                                    value={formik.values.longitude}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder={tPlaces(
                                        'longitude_placeholder',
                                    )}
                                    aria-invalid={Boolean(
                                        formik.touched.longitude &&
                                        formik.errors.longitude,
                                    )}
                                />
                                <InputError
                                    message={
                                        formik.touched.longitude
                                            ? translateError(
                                                  formik.errors.longitude,
                                              )
                                            : undefined
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                            <Label htmlFor="description">
                                {tPlaces('description')}
                            </Label>
                            <span className="text-xs text-muted-foreground tabular-nums">
                                {formik.values.description.length}/255
                            </span>
                        </div>
                        <Textarea
                            id="description"
                            name="description"
                            rows={3}
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tPlaces('description_placeholder')}
                            aria-invalid={Boolean(
                                formik.touched.description &&
                                formik.errors.description,
                            )}
                        />
                        <InputError
                            message={
                                formik.touched.description
                                    ? translateError(formik.errors.description)
                                    : undefined
                            }
                        />
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {tPlaces('cancel')}
                        </Button>

                        <Button type="submit" disabled={formik.isSubmitting}>
                            {formik.isSubmitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            {formik.isSubmitting
                                ? tPlaces('saving')
                                : editingPlace
                                  ? tPlaces('update')
                                  : tPlaces('save')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
