export type AdModerationStatus = 'pending' | 'approved' | 'rejected';
export type AdminAdStatusFilter = 'all' | AdModerationStatus;
export type AdminAdTypeFilter = 'all' | 'free' | 'paid';

export interface AdminAdImage {
    id: number;
    ad_id: number;
    image: string | null;
    image_id: string | null;
    type: string;
    size: string | null;
}

export interface AdminAdRelationCategory {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    slug: string;
}

export interface AdminAdRelationPlace {
    id: number;
    name_en: string | null;
    name_ar: string | null;
    slug: string;
}

export interface AdminAd {
    id: number;
    user_id: number | null;
    category_id: number | null;
    place_id: number | null;
    reference_number: string | null;
    browser_id: string | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    whatsup: string | null;
    title: string;
    slug: string;
    price: string | null;
    description: string | null;
    type: 'free' | 'paid';
    featured: boolean;
    published: boolean;
    status: AdModerationStatus;
    views: number;
    reason: string | null;
    start_date: string | null;
    end_date: string | null;
    created_at?: string;
    updated_at?: string;
    images: AdminAdImage[];
    category?: AdminAdRelationCategory | null;
    place?: AdminAdRelationPlace | null;
}

export interface AdminAdEditValues {
    title: string;
    price: string;
    type: 'free' | 'paid';
    status: AdModerationStatus;
    featured: boolean;
    published: boolean;
    reason: string;
    description: string;
    start_date: string;
    end_date: string;
}

export const emptyAdminAdEditValues: AdminAdEditValues = {
    title: '',
    price: '',
    type: 'free',
    status: 'pending',
    featured: false,
    published: false,
    reason: '',
    description: '',
    start_date: '',
    end_date: '',
};

const toDateInput = (value: string | null): string => {
    if (!value) {
        return '';
    }

    return value.slice(0, 10);
};

export function adminAdToEditValues(ad: AdminAd): AdminAdEditValues {
    return {
        title: ad.title ?? '',
        price: ad.price ?? '',
        type: ad.type === 'paid' ? 'paid' : 'free',
        status: ad.status ?? 'pending',
        featured: Boolean(ad.featured),
        published: Boolean(ad.published),
        reason: ad.reason ?? '',
        description: ad.description ?? '',
        start_date: toDateInput(ad.start_date),
        end_date: toDateInput(ad.end_date),
    };
}

export function getAdminAdCategoryName(
    ad: AdminAd,
    isArabic: boolean,
): string | null {
    if (!ad.category) {
        return null;
    }

    if (isArabic) {
        return (
            ad.category.title_ar?.trim() ||
            ad.category.title_en?.trim() ||
            ad.category.slug
        );
    }

    return (
        ad.category.title_en?.trim() ||
        ad.category.title_ar?.trim() ||
        ad.category.slug
    );
}

export function getAdminAdPlaceName(
    ad: AdminAd,
    isArabic: boolean,
): string | null {
    if (!ad.place) {
        return null;
    }

    if (isArabic) {
        return (
            ad.place.name_ar?.trim() ||
            ad.place.name_en?.trim() ||
            ad.place.slug
        );
    }

    return (
        ad.place.name_en?.trim() || ad.place.name_ar?.trim() || ad.place.slug
    );
}

export function formatAdminAdPrice(
    price: string | null,
    negotiableLabel: string,
): string {
    if (!price || price.trim() === '') {
        return negotiableLabel;
    }

    const numeric = Number(price);
    if (Number.isNaN(numeric)) {
        return price;
    }

    return numeric.toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });
}
