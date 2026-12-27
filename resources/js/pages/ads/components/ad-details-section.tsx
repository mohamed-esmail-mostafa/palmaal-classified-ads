import type { FormikProps } from 'formik';
import { FileText, Sparkles, Tag } from 'lucide-react';
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import useTranslations from '@/hooks/use-translations';
import { cn } from '@/lib/utils';
import type { AdType, CreateAdFormValues } from './ad-types';

interface AdDetailsSectionProps {
    formik: FormikProps<CreateAdFormValues>;
    translateError: (error?: string) => string | undefined;
}

export default function AdDetailsSection({
    formik,
    translateError,
}: AdDetailsSectionProps) {
    const { tAds } = useTranslations();

    const titleError =
        formik.touched.title || formik.submitCount > 0
            ? translateError(formik.errors.title)
            : undefined;
    const priceError =
        formik.touched.price || formik.submitCount > 0
            ? translateError(formik.errors.price)
            : undefined;

    const adTypes: {
        value: AdType;
        title: string;
        description: string;
        icon: typeof Tag;
    }[] = [
        {
            value: 'free',
            title: tAds('type_free'),
            description: tAds('type_free_desc'),
            icon: Tag,
        },
        {
            value: 'paid',
            title: tAds('type_paid'),
            description: tAds('type_paid_desc'),
            icon: Sparkles,
        },
    ];

    return (
        <Card className="border-gray-200/80 shadow-xs dark:border-gray-800">
            <CardHeader className="border-b border-gray-100 pb-4 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileText className="size-4" />
                    </div>
                    <div>
                        <CardTitle className="text-base">
                            {tAds('section_details')}
                        </CardTitle>
                        <CardDescription>
                            {tAds('section_details_hint')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="title">
                            {tAds('title')}
                            <span className="ms-1 text-destructive">*</span>
                        </Label>
                        <Input
                            id="title"
                            name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tAds('title_placeholder')}
                            aria-invalid={Boolean(titleError)}
                        />
                        <InputError message={titleError} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="price">{tAds('price')}</Label>
                        <Input
                            id="price"
                            name="price"
                            type="number"
                            step="0.01"
                            min="0"
                            dir="ltr"
                            value={formik.values.price}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder={tAds('price_placeholder')}
                            aria-invalid={Boolean(priceError)}
                        />
                        <p className="text-[11px] text-muted-foreground">
                            {tAds('price_free_hint')}
                        </p>
                        <InputError message={priceError} />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>{tAds('ad_type')}</Label>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {adTypes.map((option) => {
                            const Icon = option.icon;
                            const isSelected =
                                formik.values.type === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                        void formik.setFieldValue(
                                            'type',
                                            option.value,
                                        );
                                    }}
                                    className={cn(
                                        'flex items-start gap-3 rounded-xl border p-3.5 text-start transition-all',
                                        isSelected
                                            ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                                            : 'border-gray-200/80 hover:border-gray-300 hover:bg-muted/30 dark:border-gray-800 dark:hover:border-gray-700',
                                    )}
                                >
                                    <div
                                        className={cn(
                                            'flex size-9 shrink-0 items-center justify-center rounded-lg',
                                            isSelected
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted text-muted-foreground',
                                        )}
                                    >
                                        <Icon className="size-4" />
                                    </div>

                                    <div className="space-y-0.5">
                                        <p className="text-sm font-semibold text-foreground">
                                            {option.title}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {option.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="description">{tAds('description')}</Label>
                    <Textarea
                        id="description"
                        name="description"
                        rows={5}
                        value={formik.values.description}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder={tAds('description_placeholder')}
                    />
                    <InputError
                        message={translateError(formik.errors.description)}
                    />
                </div>
            </CardContent>
        </Card>
    );
}
