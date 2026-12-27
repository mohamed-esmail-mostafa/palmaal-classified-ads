import { router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { Link2, Loader2 } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
    store,
    update,
} from '@/actions/App/Http/Controllers/web/BannerController';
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
import ImagePicker from '@/components/ui/image-picker';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import {
    bannerToFormValues,
    emptyBannerFormValues,
    type Banner,
    type BannerFormValues,
} from './banner-types';

interface BannerFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingBanner: Banner | null;
}

export default function BannerFormDialog({
    open,
    onOpenChange,
    editingBanner,
}: BannerFormDialogProps) {
    const { tBanners } = useTranslations();

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tBanners(error, { defaultValue: error });
    };

    const initialValues = useMemo<BannerFormValues>(
        () =>
            editingBanner
                ? bannerToFormValues(editingBanner)
                : emptyBannerFormValues,
        [editingBanner],
    );

    const validationSchema = useMemo(
        () =>
            Yup.object({
                title: Yup.string()
                    .required('title_required')
                    .max(255, 'max_255'),
                button_text: Yup.string().max(255, 'max_255'),
                button_url: Yup.string().max(255, 'max_255'),
                sort_order: Yup.number()
                    .typeError('invalid_sort_order')
                    .min(0, 'invalid_sort_order')
                    .integer('invalid_sort_order'),
                image: Yup.mixed<File>()
                    .nullable()
                    .test(
                        'required-on-create',
                        'image_required',
                        (file) =>
                            Boolean(editingBanner) || file instanceof File,
                    ),
            }),
        [editingBanner],
    );

    const formik = useFormik<BannerFormValues>({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
            const isEditing = editingBanner !== null;

            const payload: Record<string, string | File> = {
                title: values.title.trim(),
                description: values.description.trim(),
                button_text: values.button_text.trim(),
                button_url: values.button_url.trim(),
                sort_order: values.sort_order.trim() || '0',
                is_active: values.is_active ? '1' : '0',
                ...(values.image instanceof File
                    ? { image: values.image }
                    : {}),
            };

            const url = isEditing ? update.url(editingBanner.id) : store.url();

            const requestData = isEditing
                ? { ...payload, _method: 'put' }
                : payload;

            router.post(url, requestData, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(
                        tBanners(
                            isEditing ? 'banner_updated' : 'banner_created',
                        ),
                    );
                    resetForm({ values: emptyBannerFormValues });
                    onOpenChange(false);
                },
                onError: (errors: Record<string, string>) => {
                    setErrors(errors);
                    toast.error(tBanners('banner_save_error'));
                },
                onFinish: () => {
                    setSubmitting(false);
                },
            });
        },
    });

    useEffect(() => {
        if (!open) {
            formik.resetForm({ values: emptyBannerFormValues });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const titleError =
        formik.touched.title || formik.submitCount > 0
            ? translateError(formik.errors.title)
            : undefined;

    const imageError =
        formik.touched.image || formik.submitCount > 0
            ? translateError(
                  typeof formik.errors.image === 'string'
                      ? formik.errors.image
                      : undefined,
              )
            : undefined;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader className="text-start sm:text-start">
                    <DialogTitle>
                        {editingBanner
                            ? tBanners('edit_banner')
                            : tBanners('add_banner')}
                    </DialogTitle>
                    <DialogDescription>
                        {tBanners('form_description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">
                            {tBanners('banner_title')}
                            <span className="ms-1 text-destructive">*</span>
                        </Label>
                        <Input
                            id="title"
                            name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tBanners('banner_title_placeholder')}
                            aria-invalid={Boolean(titleError)}
                        />
                        <InputError message={titleError} />
                    </div>

                    <ImagePicker
                        id="banner-image"
                        label={tBanners('image')}
                        required={!editingBanner}
                        initialPreview={editingBanner?.image ?? null}
                        onChange={(file) => {
                            void formik.setFieldValue('image', file);
                            void formik.setFieldTouched('image', true, false);
                        }}
                        error={imageError}
                    />

                    <div className="space-y-2">
                        <Label htmlFor="description">
                            {tBanners('description')}
                        </Label>
                        <Textarea
                            id="description"
                            name="description"
                            rows={3}
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tBanners('description_placeholder')}
                        />
                        <InputError
                            message={translateError(formik.errors.description)}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-lg border border-gray-200/80 bg-muted/20 p-3.5 sm:grid-cols-2 dark:border-gray-800">
                        <div className="space-y-2">
                            <Label
                                htmlFor="button_text"
                                className="flex items-center gap-1.5"
                            >
                                <Link2 className="size-3.5 text-primary" />
                                <span>{tBanners('button_text')}</span>
                            </Label>
                            <Input
                                id="button_text"
                                name="button_text"
                                value={formik.values.button_text}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tBanners(
                                    'button_text_placeholder',
                                )}
                            />
                            <InputError
                                message={
                                    formik.touched.button_text
                                        ? translateError(
                                              formik.errors.button_text,
                                          )
                                        : undefined
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="button_url">
                                {tBanners('button_url')}
                            </Label>
                            <Input
                                id="button_url"
                                name="button_url"
                                dir="ltr"
                                value={formik.values.button_url}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tBanners('button_url_placeholder')}
                            />
                            <InputError
                                message={
                                    formik.touched.button_url
                                        ? translateError(
                                              formik.errors.button_url,
                                          )
                                        : undefined
                                }
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="sort_order">
                                {tBanners('sort_order')}
                            </Label>
                            <Input
                                id="sort_order"
                                name="sort_order"
                                type="number"
                                min={0}
                                dir="ltr"
                                value={formik.values.sort_order}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            <InputError
                                message={
                                    formik.touched.sort_order
                                        ? translateError(
                                              formik.errors.sort_order,
                                          )
                                        : undefined
                                }
                            />
                        </div>

                        <div className="flex items-center justify-between rounded-lg border border-gray-200/80 bg-muted/30 px-4 py-2.5 dark:border-gray-800">
                            <div className="space-y-0.5">
                                <Label
                                    htmlFor="banner_is_active"
                                    className="cursor-pointer"
                                >
                                    {tBanners('status')}
                                </Label>
                                <p className="text-xs text-muted-foreground">
                                    {formik.values.is_active
                                        ? tBanners('active')
                                        : tBanners('inactive')}
                                </p>
                            </div>

                            <Switch
                                id="banner_is_active"
                                checked={formik.values.is_active}
                                onCheckedChange={(checked) => {
                                    void formik.setFieldValue(
                                        'is_active',
                                        checked,
                                    );
                                }}
                            />
                        </div>
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {tBanners('cancel')}
                        </Button>

                        <Button type="submit" disabled={formik.isSubmitting}>
                            {formik.isSubmitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            {formik.isSubmitting
                                ? tBanners('saving')
                                : editingBanner
                                  ? tBanners('update')
                                  : tBanners('save')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
