export interface Category {
    id: number;
    title_ar: string;
    title_en: string;
    slug: string;
    image: string | null;
    description: string | null;
    children: CategoryChild[];
}

export interface CategoryChild {
    id: number;
    title_ar: string;
    title_en: string;
    slug: string;
    image: string | null;
    description: string | null;
}

export type CategoryViewMode = 'list' | 'grid';

export function getPublicCategoryTitle(
    category: Pick<CategoryChild, 'title_ar' | 'title_en' | 'slug'>,
    isArabic: boolean,
): string {
    const ar = category.title_ar?.trim();
    const en = category.title_en?.trim();

    if (isArabic) {
        return ar || en || category.slug;
    }

    return en || ar || category.slug;
}
