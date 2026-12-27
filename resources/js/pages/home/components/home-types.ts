export interface HomeAdImage {
    id: number;
    ad_id: number;
    image: string | null;
    image_id: string | null;
    type: string;
    size: string | null;
}

export interface HomeAd {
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
    status: string;
    views: number;
    created_at?: string;
    images: HomeAdImage[];
}

export interface HomeCategory {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    slug: string;
    image: string | null;
    description: string | null;
    is_active: boolean;
    sort_order: number;
    parent_id: number | null;
    children?: HomeCategory[];
}

export interface HomePlace {
    id: number;
    name_en: string | null;
    name_ar: string | null;
    slug: string;
    description: string | null;
    address: string | null;
}

export type HomeAdTypeFilter = 'all' | 'free' | 'paid';

export function getHomeCategoryLabel(
    category: HomeCategory,
    isArabic: boolean,
): string {
    if (isArabic) {
        return (
            category.title_ar?.trim() ||
            category.title_en?.trim() ||
            category.slug
        );
    }

    return (
        category.title_en?.trim() || category.title_ar?.trim() || category.slug
    );
}

export function getHomePlaceLabel(place: HomePlace, isArabic: boolean): string {
    if (isArabic) {
        return place.name_ar?.trim() || place.name_en?.trim() || place.slug;
    }

    return place.name_en?.trim() || place.name_ar?.trim() || place.slug;
}

export function buildCategoryLookup(
    categories: HomeCategory[],
): Map<number, HomeCategory> {
    const map = new Map<number, HomeCategory>();

    const walk = (items: HomeCategory[]) => {
        for (const item of items) {
            map.set(item.id, item);
            if (item.children && item.children.length > 0) {
                walk(item.children);
            }
        }
    };

    walk(categories);
    return map;
}

export function collectCategorySubtreeIds(category: HomeCategory): Set<number> {
    const ids = new Set<number>([category.id]);

    for (const child of category.children ?? []) {
        for (const id of collectCategorySubtreeIds(child)) {
            ids.add(id);
        }
    }

    return ids;
}

export function formatAdPrice(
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
