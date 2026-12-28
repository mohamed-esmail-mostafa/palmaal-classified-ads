import { router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { Loader2 } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { update } from '@/actions/App/Http/Controllers/web/AdController';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import {
    adminAdToEditValues,
    emptyAdminAdEditValues,
    type AdModerationStatus,
    type AdminAd,
    type AdminAdEditValues,
} from './admin-ad-types';

interface AdminAdEditDialogProps {
    ad: AdminAd | null;
    onOpenChange: (open: boolean) => void;
    onUpdated: () => void;
}

export default function AdminAdEditDialog({
    ad,
    onOpenChange,
    onUpdated,
}: AdminAdEditDialogProps) {
    const { tAds } = useTranslations();

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tAds(error, { defaultValue: error });
    };

    const initialValues = useMemo<AdminAdEditValues>(
        () => (ad ? adminAdToEditValues(ad) : emptyAdminAdEditValues),
        [ad],
    );

    const validationSchema = Yup.object({
        title: Yup.string().required('title_required').max(255, 'max_255'),
        price: Yup.string()
            .nullable()
            .test('valid-price', 'invalid_price', (value) => {
                if (!value || value.trim() === '') {
                    return true;
                }
                const parsed = Number(value);
                return Number.isFinite(parsed) && parsed >= 0;
            }),
        reason: Yup.string().max(255, 'max_255'),
    });

    const formik = useFormik<AdminAdEditValues>({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors }) => {
            if (!ad) {
                return;
            }

            router.put(
                update.url(ad.id),
                {
                    title: values.title.trim(),
                    price: values.price.trim() || null,
                    type: values.type,
                    status: values.status,
                    featured: values.featured,
                    published: values.published,
                    reason: values.reason.trim() || null,
                    description: values.description.trim() || null,
                    start_date: values.start_date || null,
                    end_date: values.end_date || null,
                },
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        toast.success(tAds('ad_updated'));
                        onUpdated();
                        onOpenChange(false);
                    },
                    onError: (errors: Record<string, string>) => {
                        setErrors(errors);
                        toast.error(tAds('ad_update_error'));
                    },
                    onFinish: () => {
                        setSubmitting(false);
                    },
                },
            );
        },
    });

    useEffect(() => {
        if (!ad) {
            formik.resetForm({ values: emptyAdminAdEditValues });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ad]);

    return (
        <Dialog open={ad !== null} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader className="text-start sm:text-start">
                    <DialogTitle>{tAds('moderate_ad')}</DialogTitle>
                    <DialogDescription>
                        {tAds('moderate_ad_desc')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="space-y-2 sm:col-span-2">
                            <Label htmlFor="admin-ad-title">
                                {tAds('title')}
                            </Label>
                            <Input
                                id="admin-ad-title"
                                name="title"
                                value={formik.values.title}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            <InputError
                                message={
                                    formik.touched.title
                                        ? translateError(formik.errors.title)
                                        : undefined
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="admin-ad-price">
                                {tAds('price')}
                            </Label>
                            <Input
                                id="admin-ad-price"
                                name="price"
                                type="number"
                                step="0.01"
                                min="0"
                                dir="ltr"
                                value={formik.values.price}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            <InputError
                                message={
                                    formik.touched.price
                                        ? translateError(formik.errors.price)
                                        : undefined
                                }
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label>{tAds('table_status')}</Label>
                            <Select
                                value={formik.values.status}
                                onValueChange={(value: AdModerationStatus) => {
                                    void formik.setFieldValue('status', value);
                                    if (value === 'approved') {
                                        void formik.setFieldValue(
                                            'published',
                                            true,
                                        );
                                    } else if (value === 'rejected') {
                                        void formik.setFieldValue(
                                            'published',
                                            false,
                                        );
                                    }
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pending">
                                        {tAds('status_pending')}
                                    </SelectItem>
                                    <SelectItem value="approved">
                                        {tAds('status_approved')}
                                    </SelectItem>
                                    <SelectItem value="rejected">
                                        {tAds('status_rejected')}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label>{tAds('ad_type')}</Label>
                            <Select
                                value={formik.values.type}
                                onValueChange={(value: 'free' | 'paid') => {
                                    void formik.setFieldValue('type', value);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="free">
                                        {tAds('filter_type_free')}
                                    </SelectItem>
                                    <SelectItem value="paid">
                                        {tAds('filter_type_paid')}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex items-center justify-between rounded-lg border border-gray-200/80 bg-muted/30 px-4 py-3 dark:border-gray-800">
                            <Label
                                htmlFor="admin-ad-published"
                                className="cursor-pointer"
                            >
                                {tAds('published')}
                            </Label>
                            <Switch
                                id="admin-ad-published"
                                checked={formik.values.published}
                                onCheckedChange={(checked) => {
                                    void formik.setFieldValue(
                                        'published',
                                        checked,
                                    );
                                }}
                            />
                        </div>

                        <div className="flex items-center justify-between rounded-lg border border-gray-200/80 bg-muted/30 px-4 py-3 dark:border-gray-800">
                            <Label
                                htmlFor="admin-ad-featured"
                                className="cursor-pointer"
                            >
                                {tAds('featured')}
                            </Label>
                            <Switch
                                id="admin-ad-featured"
                                checked={formik.values.featured}
                                onCheckedChange={(checked) => {
                                    void formik.setFieldValue(
                                        'featured',
                                        checked,
                                    );
                                }}
                            />
                        </div>
                    </div>

                    {formik.values.status === 'rejected' && (
                        <div className="space-y-2">
                            <Label htmlFor="admin-ad-reason">
                                {tAds('rejection_reason')}
                            </Label>
                            <Input
                                id="admin-ad-reason"
                                name="reason"
                                value={formik.values.reason}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tAds(
                                    'rejection_reason_placeholder',
                                )}
                            />
                            <InputError
                                message={translateError(formik.errors.reason)}
                            />
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="admin-ad-start">
                                {tAds('start_date')}
                            </Label>
                            <Input
                                id="admin-ad-start"
                                name="start_date"
                                type="date"
                                dir="ltr"
                                value={formik.values.start_date}
                                onChange={formik.handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="admin-ad-end">
                                {tAds('end_date')}
                            </Label>
                            <Input
                                id="admin-ad-end"
                                name="end_date"
                                type="date"
                                dir="ltr"
                                value={formik.values.end_date}
                                onChange={formik.handleChange}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="admin-ad-description">
                            {tAds('description')}
                        </Label>
                        <Textarea
                            id="admin-ad-description"
                            name="description"
                            rows={4}
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {tAds('cancel')}
                        </Button>

                        <Button type="submit" disabled={formik.isSubmitting}>
                            {formik.isSubmitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            {formik.isSubmitting
                                ? tAds('saving')
                                : tAds('save_changes')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
