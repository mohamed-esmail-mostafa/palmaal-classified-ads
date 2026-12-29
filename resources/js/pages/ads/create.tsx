import { Head, router } from '@inertiajs/react';
import { useFormik } from 'formik';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { store } from '@/actions/App/Http/Controllers/web/AdController';
import useCategories from '@/hooks/categories/use-categories';
import usePlaces from '@/hooks/places/use-places';
import useAuth from '@/hooks/use-auth';
import useTranslations from '@/hooks/use-translations';
import AdCategorySelector from './components/ad-category-selector';
import AdContactSection from './components/ad-contact-section';
import AdDetailsSection from './components/ad-details-section';
import AdImagesPicker from './components/ad-images-picker';
import AdPageHeader from './components/ad-page-header';
import AdSummaryCard from './components/ad-summary-card';
import {
    generateBrowserReferenceNumber,
    getOrCreateBrowserId,
    type AdCategory,
    type AdImageItem,
    type AdPlace,
    type CreateAdFormValues,
} from './components/ad-types';
import useAdPurpose from '@/hooks/ads-purpose/use-ad-purpose';
import AdPurposeSection from './components/ad-purpose-section';

export default function CreateAdPage() {
    const { auth } = useAuth();
    const { isArabic, tAds } = useTranslations();
    const {adsPurpose}=useAdPurpose()
    console.log("adsPurpose",adsPurpose)

    const {
        categories,
        categoriesIsError,
        categoriesLoading,
        categoriesRefetch,
    } = useCategories();
    const { places, placesIsError, placesLoading, placesRefetch } = usePlaces();

    const categoryList: AdCategory[] = useMemo(
        () => (Array.isArray(categories) ? categories : []),
        [categories],
    );
    const placeList: AdPlace[] = useMemo(
        () => (Array.isArray(places) ? places : []),
        [places],
    );

    const isAuthenticated = Boolean(auth?.user);
    const [browserId] = useState<string>(() =>
        isAuthenticated ? '' : getOrCreateBrowserId(),
    );

    const translateError = (error?: string): string | undefined => {
        if (!error) {
            return undefined;
        }

        return tAds(error, { defaultValue: error });
    };

    const initialValues = useMemo<CreateAdFormValues>(
        () => ({
            category_id: '',
            place_id: '',
            title: '',
            price: '',
             ad_purpose_id: '',
            type: 'free',
            description: '',
            name: auth?.user?.name ?? '',
            email: auth?.user?.email ?? '',
            phone: '',
            whatsup: '',
            images: [],
        }),
        [auth?.user?.email, auth?.user?.name],
    );

    const validationSchema = Yup.object({
        title: Yup.string().required('title_required').max(255, 'max_255'),
        category_id: Yup.string().required('category_required'),
        price: Yup.string()
            .nullable()
            .test('valid-price', 'invalid_price', (value) => {
                if (!value || value.trim() === '') {
                    return true;
                }

                const parsed = Number(value);
                return Number.isFinite(parsed) && parsed >= 0;
            }),
        name: Yup.string().max(255, 'max_255'),
        email: Yup.string().email('invalid_email').max(255, 'max_255'),
        phone: Yup.string().max(50, 'max_50'),
        whatsup: Yup.string().max(50, 'max_50'),
    });

    const revokeImages = (items: AdImageItem[]) => {
        for (const item of items) {
            URL.revokeObjectURL(item.previewUrl);
        }
    };

    const formik = useFormik<CreateAdFormValues>({
        initialValues,
        enableReinitialize: true,
        validationSchema,
        onSubmit: (values, { setSubmitting, setErrors, resetForm }) => {
            const guestBrowserId = isAuthenticated
                ? null
                : browserId || getOrCreateBrowserId();
            const guestReference = guestBrowserId
                ? generateBrowserReferenceNumber(guestBrowserId)
                : null;

            const payload = {
                category_id: values.category_id,
                place_id: values.place_id || null,
                title: values.title.trim(),
                price: values.price.trim() || null,
                type: values.type,
                description: values.description.trim() || null,
                name: values.name.trim() || null,
                email: values.email.trim() || null,
                phone: values.phone.trim() || null,
                whatsup: values.whatsup.trim() || null,
                ...(guestBrowserId ? { browser_id: guestBrowserId } : {}),
                ...(guestReference ? { reference_number: guestReference } : {}),
                images: values.images.map((item) => item.file),
                ad_purpose_id: Number(values.ad_purpose_id)
            };
            
            router.post(store.url(), payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => {
                    toast.success(tAds('ad_created'), {
                        description: guestReference
                            ? tAds('ad_created_ref', {
                                  reference: guestReference,
                              })
                            : undefined,
                    });
                    revokeImages(values.images);
                    resetForm({ values: initialValues });
                },
                onError: (errors) => {
                    setErrors(errors as Record<string, string>);
                    toast.error(tAds('ad_create_error'));
                },
                onFinish: () => {
                    setSubmitting(false);
                },
            });
        },
    });

    const latestImagesRef = useRef<AdImageItem[]>(formik.values.images);
    latestImagesRef.current = formik.values.images;

    useEffect(() => {
        return () => {
            revokeImages(latestImagesRef.current);
        };
    }, []);

    const handleReset = () => {
        revokeImages(formik.values.images);
        formik.resetForm({ values: initialValues });
    };

    const categoryError =
        formik.touched.category_id || formik.submitCount > 0
            ? translateError(formik.errors.category_id)
            : undefined;

    return (
        <div
            dir={isArabic ? 'rtl' : 'ltr'}
            className="min-h-screen bg-gray-50/70 dark:bg-gray-950"
        >
            <Head title={tAds('page_title')} />

            <AdPageHeader browserId={browserId} />

            <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
                <div className="mb-6 space-y-1">
                    <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        {tAds('page_title')}
                    </h2>
                    <p className="text-sm text-muted-foreground sm:text-base">
                        {tAds('page_subtitle')}
                    </p>
                </div>

                <form
                    onSubmit={formik.handleSubmit}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                >
                    <div className="space-y-6 lg:col-span-8">
                        <AdCategorySelector
                            categories={categoryList}
                            categoriesLoading={categoriesLoading}
                            categoriesIsError={categoriesIsError}
                            onRetryCategories={() => {
                                void categoriesRefetch();
                            }}
                            places={placeList}
                            placesLoading={placesLoading}
                            placesIsError={placesIsError}
                            onRetryPlaces={() => {
                                void placesRefetch();
                            }}
                            selectedCategoryId={formik.values.category_id}
                            onSelectCategoryId={(categoryId) => {
                                void formik.setFieldValue(
                                    'category_id',
                                    categoryId,
                                );
                            }}
                            selectedPlaceId={formik.values.place_id}
                            onSelectPlaceId={(placeId) => {
                                void formik.setFieldValue('place_id', placeId);
                            }}
                            categoryError={categoryError}
                            placeError={translateError(formik.errors.place_id)}
                        />
                        <AdPurposeSection formik={formik} />

                        <AdDetailsSection
                            formik={formik}
                            translateError={translateError}
                        />

                        <AdImagesPicker
                            images={formik.values.images}
                            onChange={(images) => {
                                void formik.setFieldValue('images', images);
                            }}
                            error={
                                typeof formik.errors.images === 'string'
                                    ? translateError(formik.errors.images)
                                    : undefined
                            }
                        />

                        <AdContactSection
                            formik={formik}
                            translateError={translateError}
                        />
                    </div>

                    <div className="lg:col-span-4">
                        <AdSummaryCard
                            values={formik.values}
                            categories={categoryList}
                            places={placeList}
                            isSubmitting={formik.isSubmitting}
                            isAuthenticated={isAuthenticated}
                            browserId={browserId}
                            onReset={handleReset}
                        />
                    </div>
                </form>
            </main>
        </div>
    );
}
