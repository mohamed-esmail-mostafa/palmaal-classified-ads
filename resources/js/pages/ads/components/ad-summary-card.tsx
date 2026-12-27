import {
    CheckCircle2,
    ImageIcon,
    Lightbulb,
    Loader2,
    RotateCcw,
    Send,
    ShieldCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import useTranslations from '@/hooks/use-translations';
import {
    findCategoryPath,
    getCategoryLabel,
    getPlaceLabel,
    type AdCategory,
    type AdPlace,
    type CreateAdFormValues,
} from './ad-types';

interface AdSummaryCardProps {
    values: CreateAdFormValues;
    categories: AdCategory[];
    places: AdPlace[];
    isSubmitting: boolean;
    isAuthenticated: boolean;
    browserId: string;
    onReset: () => void;
}

export default function AdSummaryCard({
    values,
    categories,
    places,
    isSubmitting,
    isAuthenticated,
    browserId,
    onReset,
}: AdSummaryCardProps) {
    const { tAds, isArabic } = useTranslations();

    const coverPreview = values.images[0]?.previewUrl ?? null;

    const parsedCategoryId = values.category_id
        ? Number(values.category_id)
        : null;
    const categoryPath =
        parsedCategoryId !== null && !Number.isNaN(parsedCategoryId)
            ? findCategoryPath(categories, parsedCategoryId)
            : [];
    const categoryText =
        categoryPath.length > 0
            ? categoryPath
                  .map((item) => getCategoryLabel(item, isArabic))
                  .join(' / ')
            : tAds('summary_not_selected');

    const selectedPlace = values.place_id
        ? places.find((item) => String(item.id) === values.place_id)
        : undefined;
    const placeText = selectedPlace
        ? getPlaceLabel(selectedPlace, isArabic)
        : tAds('summary_not_selected');

    return (
        <div className="space-y-4 lg:sticky lg:top-22">
            <Card className="overflow-hidden border-gray-200/80 shadow-xs dark:border-gray-800">
                <CardHeader className="border-b border-gray-100 pb-3 dark:border-gray-800">
                    <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-base">
                            {tAds('summary_title')}
                        </CardTitle>

                        <Badge
                            variant={
                                values.type === 'paid' ? 'default' : 'secondary'
                            }
                        >
                            {values.type === 'paid'
                                ? tAds('type_paid')
                                : tAds('type_free')}
                        </Badge>
                    </div>
                </CardHeader>

                <CardContent className="space-y-4 pt-4">
                    <div className="aspect-video overflow-hidden rounded-xl border border-gray-200/80 bg-muted/40 dark:border-gray-800">
                        {coverPreview ? (
                            <img
                                src={coverPreview}
                                alt={values.title || tAds('summary_untitled')}
                                className="size-full object-cover"
                            />
                        ) : (
                            <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground/60">
                                <ImageIcon className="size-8" />
                                <span className="text-xs">
                                    {tAds('no_images_selected')}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="space-y-1">
                        <h3 className="line-clamp-2 text-base font-bold text-foreground">
                            {values.title.trim() || tAds('summary_untitled')}
                        </h3>
                        <p className="text-sm font-semibold text-primary tabular-nums">
                            {values.price
                                ? values.price
                                : tAds('summary_negotiable')}
                        </p>
                    </div>

                    <dl className="space-y-2 border-t border-gray-100 pt-3 text-xs dark:border-gray-800">
                        <div className="flex items-start justify-between gap-3">
                            <dt className="text-muted-foreground">
                                {tAds('summary_category')}
                            </dt>
                            <dd className="text-end font-medium text-foreground">
                                {categoryText}
                            </dd>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                            <dt className="text-muted-foreground">
                                {tAds('summary_place')}
                            </dt>
                            <dd className="text-end font-medium text-foreground">
                                {placeText}
                            </dd>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                            <dt className="text-muted-foreground">
                                {tAds('summary_images')}
                            </dt>
                            <dd className="font-medium text-foreground tabular-nums">
                                {values.images.length}
                            </dd>
                        </div>
                    </dl>

                    {!isAuthenticated && browserId && (
                        <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs">
                            <div className="flex items-center gap-1.5 font-semibold text-primary">
                                <ShieldCheck className="size-4 shrink-0" />
                                <span>{tAds('guest_reference_label')}</span>
                            </div>
                            <p
                                dir="ltr"
                                className="mt-1 font-mono text-xs font-medium text-foreground"
                            >
                                {browserId}
                            </p>
                            <p className="mt-1 text-[11px] text-muted-foreground">
                                {tAds('guest_reference_hint')}
                            </p>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="flex flex-col gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full gap-2"
                        size="lg"
                    >
                        {isSubmitting ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Send className="size-4" />
                        )}
                        {isSubmitting
                            ? tAds('submitting_ad')
                            : tAds('submit_ad')}
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={onReset}
                        disabled={isSubmitting}
                        className="w-full gap-2"
                    >
                        <RotateCcw className="size-4" />
                        {tAds('reset_form')}
                    </Button>
                </CardFooter>
            </Card>

            <Card className="border-gray-200/80 bg-muted/20 shadow-xs dark:border-gray-800">
                <CardContent className="space-y-2.5 pt-5 text-xs">
                    <div className="flex items-center gap-2 font-semibold text-foreground">
                        <Lightbulb className="size-4 text-amber-500" />
                        <span>{tAds('summary_tips_title')}</span>
                    </div>

                    <ul className="space-y-1.5 text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                            <span>{tAds('tip_1')}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                            <span>{tAds('tip_2')}</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
                            <span>{tAds('tip_3')}</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
