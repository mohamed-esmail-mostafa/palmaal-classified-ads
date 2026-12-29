export interface AdCategory {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    slug: string;
    image: string | null;
    description: string | null;
    is_active: boolean;
    parent_id: number | null;
    children?: AdCategory[];
}

export interface AdPlace {
    id: number;
    name_en: string | null;
    name_ar: string | null;
    slug: string;
    description: string | null;
    address: string | null;
}

export type AdType = 'free' | 'paid';

export interface AdImageItem {
    id: string;
    file: File;
    previewUrl: string;
}

export interface CreateAdFormValues {
    category_id: string;
    place_id: string;
    title: string;
    price: string;
    type: AdType;
    description: string;
    name: string;
    email: string;
    phone: string;
    whatsup: string;
    images: AdImageItem[];
    ad_purpose_id:string
}

export const MAX_AD_IMAGES = 10;
export const MAX_AD_IMAGE_BYTES = 5 * 1024 * 1024;

const BROWSER_ID_STORAGE_KEY = 'palmaal_browser_id';

export function getOrCreateBrowserId(): string {
    if (typeof window === 'undefined') {
        return '';
    }

    try {
        const existing = window.localStorage.getItem(BROWSER_ID_STORAGE_KEY);
        if (existing && existing.trim() !== '') {
            return existing;
        }

        const generated = generateUniqueBrowserCode();
        window.localStorage.setItem(BROWSER_ID_STORAGE_KEY, generated);
        return generated;
    } catch {
        return generateUniqueBrowserCode();
    }
}

export function generateUniqueBrowserCode(): string {
    if (
        typeof crypto !== 'undefined' &&
        typeof crypto.randomUUID === 'function'
    ) {
        return `BRW-${crypto.randomUUID().replace(/-/g, '').slice(0, 12).toUpperCase()}`;
    }

    const timePart = Date.now().toString(36).toUpperCase();
    const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `BRW-${timePart}${randomPart}`;
}

export function generateBrowserReferenceNumber(browserId: string): string {
    const cleanBrowser = (browserId || 'BRW')
        .replace(/[^A-Za-z0-9]/g, '')
        .slice(-6)
        .toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    return `${cleanBrowser}-${timestamp}-${randomDigits}`;
}

export function getCategoryLabel(
    category: AdCategory,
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

export function getPlaceLabel(place: AdPlace, isArabic: boolean): string {
    if (isArabic) {
        return place.name_ar?.trim() || place.name_en?.trim() || place.slug;
    }

    return place.name_en?.trim() || place.name_ar?.trim() || place.slug;
}

export function findCategoryPath(
    categories: AdCategory[],
    targetId: number,
): AdCategory[] {
    for (const category of categories) {
        if (category.id === targetId) {
            return [category];
        }

        if (category.children && category.children.length > 0) {
            const childPath = findCategoryPath(category.children, targetId);
            if (childPath.length > 0) {
                return [category, ...childPath];
            }
        }
    }

    return [];
}

export function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
