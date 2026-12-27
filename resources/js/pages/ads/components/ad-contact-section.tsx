import type { FormikProps } from 'formik';
import { Copy, Mail, MessageCircle, Phone, User } from 'lucide-react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import useTranslations from '@/hooks/use-translations';
import type { CreateAdFormValues } from './ad-types';

interface AdContactSectionProps {
    formik: FormikProps<CreateAdFormValues>;
    translateError: (error?: string) => string | undefined;
}

export default function AdContactSection({
    formik,
    translateError,
}: AdContactSectionProps) {
    const { tAds } = useTranslations();

    return (
        <Card className="border-gray-200/80 shadow-xs dark:border-gray-800">
            <CardHeader className="border-b border-gray-100 pb-4 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <User className="size-4" />
                    </div>
                    <div>
                        <CardTitle className="text-base">
                            {tAds('section_contact')}
                        </CardTitle>
                        <CardDescription>
                            {tAds('section_contact_hint')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="name">{tAds('name')}</Label>
                    <Input
                        id="name"
                        name="name"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder={tAds('name_placeholder')}
                    />
                    <InputError
                        message={
                            formik.touched.name
                                ? translateError(formik.errors.name)
                                : undefined
                        }
                    />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="email"
                        className="flex items-center gap-1.5"
                    >
                        <Mail className="size-3.5 text-muted-foreground" />
                        <span>{tAds('email')}</span>
                    </Label>
                    <Input
                        id="email"
                        name="email"
                        type="email"
                        dir="ltr"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder={tAds('email_placeholder')}
                    />
                    <InputError
                        message={
                            formik.touched.email
                                ? translateError(formik.errors.email)
                                : undefined
                        }
                    />
                </div>

                <div className="space-y-2">
                    <Label
                        htmlFor="phone"
                        className="flex items-center gap-1.5"
                    >
                        <Phone className="size-3.5 text-muted-foreground" />
                        <span>{tAds('phone')}</span>
                    </Label>
                    <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        value={formik.values.phone}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder={tAds('phone_placeholder')}
                    />
                    <InputError
                        message={
                            formik.touched.phone
                                ? translateError(formik.errors.phone)
                                : undefined
                        }
                    />
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <Label
                            htmlFor="whatsup"
                            className="flex items-center gap-1.5"
                        >
                            <MessageCircle className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span>{tAds('whatsapp')}</span>
                        </Label>

                        {formik.values.phone && (
                            <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                    void formik.setFieldValue(
                                        'whatsup',
                                        formik.values.phone,
                                    );
                                }}
                                className="h-6 gap-1 px-1.5 text-[11px] text-primary"
                            >
                                <Copy className="size-3" />
                                {tAds('same_as_phone')}
                            </Button>
                        )}
                    </div>

                    <Input
                        id="whatsup"
                        name="whatsup"
                        type="tel"
                        dir="ltr"
                        value={formik.values.whatsup}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder={tAds('whatsapp_placeholder')}
                    />
                    <InputError
                        message={
                            formik.touched.whatsup
                                ? translateError(formik.errors.whatsup)
                                : undefined
                        }
                    />
                </div>
            </CardContent>
        </Card>
    );
}
