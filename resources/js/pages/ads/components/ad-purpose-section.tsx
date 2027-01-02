
import InputError from '@/components/input-error';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import useAdPurpose from '@/hooks/ads-purpose/use-ad-purpose';
import useTranslations from '@/hooks/use-translations';
import { FolderTree } from 'lucide-react';
import { FormikProps } from 'formik';
import { Skeleton } from '@/components/ui/skeleton';

interface AdPurposeFormValues {
    ad_purpose_id: string;
}

interface AdPurposeSectionProps {
    formik: any;
}

export default function AdPurposeSection({
    formik,
}: AdPurposeSectionProps) {
    const { tAds, isArabic } = useTranslations();
    const { adsPurpose, adsPurposeIsLoading } = useAdPurpose();

    return (
        <Card className="border-gray-200/80 shadow-xs dark:border-gray-800">
            <CardHeader className="border-b border-gray-100 pb-4 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FolderTree className="size-4" />
                    </div>

                    <div>
                        <CardTitle className="text-base">
                            {tAds('section_ad_purpose')}
                        </CardTitle>

                        <CardDescription>
                            {tAds('ad_purpose_description')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
                <div className="space-y-2">
                    <Label htmlFor="ad_purpose_id">
                        {tAds('ad_purpose')}
                    </Label>

                   {adsPurposeIsLoading ? (
                     <div className="space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-9 w-full" />
                        </div>
                   ):(
                   <div>


                      <Select
                        name="ad_purpose_id"
                        value={String(formik.values.ad_purpose_id || '')}
                        onValueChange={(value) =>
                            formik.setFieldValue('ad_purpose_id', value)
                        }
                        disabled={adsPurposeIsLoading}
                    >
                        <SelectTrigger
                            id="ad_purpose_id"
                            className="w-full"
                        >
                            <SelectValue
                                placeholder={
                                    adsPurposeIsLoading
                                        ? tAds('loading')
                                        : tAds('select_ad_purpose')
                                }
                            />
                        </SelectTrigger>

                        <SelectContent>
                            {adsPurpose?.map((purpose:any) => (
                                <SelectItem
                                    key={purpose.id}
                                    value={String(purpose.id)}
                                >
                                    {isArabic
                                        ? purpose.name_ar
                                        : purpose.name_en}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                    <InputError
                        message={
                            formik.touched.ad_purpose_id
                                ? formik.errors.ad_purpose_id
                                : undefined
                        }
                    />
                   </div>
                   )}
                </div>
            </CardContent>
        </Card>
    );
}
