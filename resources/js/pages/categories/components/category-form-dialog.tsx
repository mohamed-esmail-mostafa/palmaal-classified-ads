import { router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { ChevronDown, Globe, Loader2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import {
    store,
    update,
} from '@/actions/App/Http/Controllers/web/CategoryController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from '@/components/ui/collapsible';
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
import { cn } from '@/lib/utils';
import {
    categoryToFormValues,
    emptyCategoryFormValues,
    flattenCategories,
    getCategoryDisplayTitle,
    getDescendantIds,
    type Category,
    type CategoryFormValues,
} from './category-types';

interface CategoryFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    editingCategory: Category | null;
    defaultParentId: number | null;
    categories: Category[];
}

const NO_PARENT_VALUE = '__none__';

export default function CategoryFormDialog({
    open,
    onOpenChange,
    editingCategory,
    defaultParentId,
    categories,
}: CategoryFormDialogProps) {
    const { tCategories, isArabic } = useTranslations();
    const [seoOpen, setSeoOpen] = useState(false);

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tCategories(error, { defaultValue: error });
    };

    const initialValues = useMemo<CategoryFormValues>(() => {
        if (editingCategory) {
            return categoryToFormValues(editingCategory);
        }

        return {
            ...emptyCategoryFormValues,
            parent_id: defaultParentId ? String(defaultParentId) : '',
        };
    }, [editingCategory, defaultParentId]);

    const parentOptions = useMemo(() => {
        const excludedIds = editingCategory
            ? getDescendantIds(editingCategory)
            : new Set<number>();

        return flattenCategories(categories).filter(
            ({ category }) => !excludedIds.has(category.id),
        );
    }, [categories, editingCategory]);

    const validationSchema = Yup.object({
        title_en: Yup.string()
            .max(255, 'max_255')
            .test('at-least-one-title', 'title_required', function (value) {
                const { title_ar } = this.parent as CategoryFormValues;
                return Boolean(value?.trim() || title_ar?.trim());
            }),
        title_ar: Yup.string()
            .max(255, 'max_255')
            .test('at-least-one-title', 'title_required', function (value) {
                const { title_en } = this.parent as CategoryFormValues;
                return Boolean(value?.trim() || title_en?.trim());
            }),
        sort_order: Yup.number()
            .typeError('invalid_sort_order')
            .min(0, 'invalid_sort_order')
            .integer('invalid_sort_order'),
        meta_title: Yup.string().max(255, 'max_255'),
        meta_description: Yup.string().max(255, 'max_255'),
        meta_keywords: Yup.string().max(255, 'max_255'),
        meta_image: Yup.string().max(255, 'max_255'),
        meta_robots: Yup.string().max(255, 'max_255'),
        meta_canonical: Yup.string().max(255, 'max_255'),
        meta_author: Yup.string().max(255, 'max_255'),
        meta_open_graph_title: Yup.string().max(255, 'max_255'),
        meta_open_graph_description: Yup.string().max(255, 'max_255'),
    });

    const formik = useFormik<CategoryFormValues>({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
            const isEditing = editingCategory !== null;

            const payload: Record<
                string,
                string | number | boolean | File | null
            > = {
                title_en: values.title_en.trim() || '',
                title_ar: values.title_ar.trim() || '',
                description: values.description.trim() || '',
                parent_id: values.parent_id || '',
                sort_order: values.sort_order.trim() || '0',
                is_active: values.is_active ? '1' : '0',
                remove_image: values.remove_image ? '1' : '0',
                meta_title: values.meta_title.trim() || '',
                meta_description: values.meta_description.trim() || '',
                meta_keywords: values.meta_keywords.trim() || '',
                meta_image: values.meta_image.trim() || '',
                meta_robots: values.meta_robots.trim() || 'index, follow',
                meta_canonical: values.meta_canonical.trim() || '',
                meta_author: values.meta_author.trim() || '',
                meta_open_graph_title:
                    values.meta_open_graph_title.trim() || '',
                meta_open_graph_description:
                    values.meta_open_graph_description.trim() || '',
                ...(values.image instanceof File
                    ? { image: values.image }
                    : {}),
            };

            const url = isEditing
                ? update.url(editingCategory.id)
                : store.url();

            const requestData = isEditing
                ? { ...payload, _method: 'put' }
                : payload;

            router.post(url, requestData, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(
                        tCategories(
                            isEditing ? 'category_updated' : 'category_created',
                        ),
                    );
                    resetForm({ values: emptyCategoryFormValues });
                    setSeoOpen(false);
                    onOpenChange(false);
                },
                onError: (errors: Record<string, string>) => {
                    setErrors(errors);
                    toast.error(tCategories('category_save_error'));
                },
                onFinish: () => {
                    setSubmitting(false);
                },
            });
        },
    });

    useEffect(() => {
        if (!open) {
            setSeoOpen(false);
            formik.resetForm({ values: emptyCategoryFormValues });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const titleEnError =
        formik.touched.title_en || formik.submitCount > 0
            ? translateError(formik.errors.title_en)
            : undefined;
    const titleArError =
        formik.touched.title_ar || formik.submitCount > 0
            ? translateError(formik.errors.title_ar)
            : undefined;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader className="text-start sm:text-start">
                    <DialogTitle>
                        {editingCategory
                            ? tCategories('edit_category')
                            : defaultParentId
                              ? tCategories('add_subcategory')
                              : tCategories('add_category')}
                    </DialogTitle>
                    <DialogDescription>
                        {tCategories('form_description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="title_en">
                                {tCategories('title_en')}
                            </Label>
                            <Input
                                id="title_en"
                                name="title_en"
                                dir="ltr"
                                value={formik.values.title_en}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tCategories(
                                    'title_en_placeholder',
                                )}
                                aria-invalid={Boolean(titleEnError)}
                            />
                            <InputError message={titleEnError} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="title_ar">
                                {tCategories('title_ar')}
                            </Label>
                            <Input
                                id="title_ar"
                                name="title_ar"
                                dir="rtl"
                                value={formik.values.title_ar}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                placeholder={tCategories(
                                    'title_ar_placeholder',
                                )}
                                aria-invalid={Boolean(titleArError)}
                            />
                            <InputError message={titleArError} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="space-y-2 sm:col-span-2">
                            <Label>{tCategories('parent_category')}</Label>
                            <Select
                                value={
                                    formik.values.parent_id || NO_PARENT_VALUE
                                }
                                onValueChange={(value) => {
                                    void formik.setFieldValue(
                                        'parent_id',
                                        value === NO_PARENT_VALUE ? '' : value,
                                    );
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue
                                        placeholder={tCategories('no_parent')}
                                    />
                                </SelectTrigger>

                                <SelectContent>
                                    <SelectItem value={NO_PARENT_VALUE}>
                                        {tCategories('no_parent')}
                                    </SelectItem>

                                    {parentOptions.map(
                                        ({ category, depth }) => {
                                            const { primary } =
                                                getCategoryDisplayTitle(
                                                    category,
                                                    isArabic,
                                                );
                                            const prefix =
                                                depth > 0
                                                    ? `${'— '.repeat(depth)}`
                                                    : '';

                                            return (
                                                <SelectItem
                                                    key={category.id}
                                                    value={String(category.id)}
                                                >
                                                    {prefix}
                                                    {primary}
                                                </SelectItem>
                                            );
                                        },
                                    )}
                                </SelectContent>
                            </Select>
                            <InputError
                                message={translateError(
                                    formik.errors.parent_id,
                                )}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="sort_order">
                                {tCategories('sort_order')}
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
                    </div>

                    <div className="flex items-center justify-between rounded-lg border border-gray-200/80 bg-muted/30 px-4 py-3 dark:border-gray-800">
                        <div className="space-y-0.5">
                            <Label
                                htmlFor="is_active"
                                className="cursor-pointer"
                            >
                                {tCategories('status')}
                            </Label>
                            <p className="text-xs text-muted-foreground">
                                {formik.values.is_active
                                    ? tCategories('active')
                                    : tCategories('inactive')}
                            </p>
                        </div>

                        <Switch
                            id="is_active"
                            checked={formik.values.is_active}
                            onCheckedChange={(checked) => {
                                void formik.setFieldValue('is_active', checked);
                            }}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">
                            {tCategories('description')}
                        </Label>
                        <Textarea
                            id="description"
                            name="description"
                            rows={3}
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tCategories('description_placeholder')}
                        />
                        <InputError
                            message={
                                formik.touched.description
                                    ? translateError(formik.errors.description)
                                    : undefined
                            }
                        />
                    </div>

                    <ImagePicker
                        id="category-image"
                        label={tCategories('image')}
                        initialPreview={
                            formik.values.remove_image
                                ? null
                                : (editingCategory?.image ?? null)
                        }
                        onChange={(file) => {
                            void formik.setFieldValue('image', file);
                            if (file) {
                                void formik.setFieldValue(
                                    'remove_image',
                                    false,
                                );
                            } else if (editingCategory?.image) {
                                void formik.setFieldValue('remove_image', true);
                            }
                        }}
                        error={translateError(formik.errors.image)}
                    />

                    <Collapsible open={seoOpen} onOpenChange={setSeoOpen}>
                        <CollapsibleTrigger asChild>
                            <button
                                type="button"
                                className="flex w-full items-center justify-between rounded-lg border border-gray-200/80 bg-muted/30 px-4 py-3 text-start transition-colors hover:bg-muted/50 dark:border-gray-800"
                            >
                                <div className="flex items-center gap-2.5">
                                    <Globe className="size-4 text-primary" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            {tCategories('seo_settings')}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {tCategories('seo_hint')}
                                        </p>
                                    </div>
                                </div>

                                <ChevronDown
                                    className={cn(
                                        'size-4 text-muted-foreground transition-transform',
                                        seoOpen && 'rotate-180',
                                    )}
                                />
                            </button>
                        </CollapsibleTrigger>

                        <CollapsibleContent className="mt-3 space-y-4 rounded-lg border border-gray-200/80 p-4 dark:border-gray-800">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="meta_title">
                                        {tCategories('meta_title')}
                                    </Label>
                                    <Input
                                        id="meta_title"
                                        name="meta_title"
                                        value={formik.values.meta_title}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    <InputError
                                        message={translateError(
                                            formik.errors.meta_title,
                                        )}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="meta_keywords">
                                        {tCategories('meta_keywords')}
                                    </Label>
                                    <Input
                                        id="meta_keywords"
                                        name="meta_keywords"
                                        value={formik.values.meta_keywords}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    <InputError
                                        message={translateError(
                                            formik.errors.meta_keywords,
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="meta_description">
                                    {tCategories('meta_description')}
                                </Label>
                                <Textarea
                                    id="meta_description"
                                    name="meta_description"
                                    rows={2}
                                    value={formik.values.meta_description}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                <InputError
                                    message={translateError(
                                        formik.errors.meta_description,
                                    )}
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="meta_robots">
                                        {tCategories('meta_robots')}
                                    </Label>
                                    <Input
                                        id="meta_robots"
                                        name="meta_robots"
                                        dir="ltr"
                                        value={formik.values.meta_robots}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="meta_author">
                                        {tCategories('meta_author')}
                                    </Label>
                                    <Input
                                        id="meta_author"
                                        name="meta_author"
                                        value={formik.values.meta_author}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="meta_canonical">
                                        {tCategories('meta_canonical')}
                                    </Label>
                                    <Input
                                        id="meta_canonical"
                                        name="meta_canonical"
                                        dir="ltr"
                                        value={formik.values.meta_canonical}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="meta_image">
                                        {tCategories('meta_image')}
                                    </Label>
                                    <Input
                                        id="meta_image"
                                        name="meta_image"
                                        dir="ltr"
                                        value={formik.values.meta_image}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="meta_open_graph_title">
                                        {tCategories('meta_open_graph_title')}
                                    </Label>
                                    <Input
                                        id="meta_open_graph_title"
                                        name="meta_open_graph_title"
                                        value={
                                            formik.values.meta_open_graph_title
                                        }
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="meta_open_graph_description">
                                        {tCategories(
                                            'meta_open_graph_description',
                                        )}
                                    </Label>
                                    <Input
                                        id="meta_open_graph_description"
                                        name="meta_open_graph_description"
                                        value={
                                            formik.values
                                                .meta_open_graph_description
                                        }
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                </div>
                            </div>
                        </CollapsibleContent>
                    </Collapsible>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={formik.isSubmitting}
                        >
                            {tCategories('cancel')}
                        </Button>

                        <Button type="submit" disabled={formik.isSubmitting}>
                            {formik.isSubmitting && (
                                <Loader2 className="size-4 animate-spin" />
                            )}
                            {formik.isSubmitting
                                ? tCategories('saving')
                                : editingCategory
                                  ? tCategories('update')
                                  : tCategories('save')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
