export interface Category {
    id: number;
    title_en: string | null;
    title_ar: string | null;
    slug: string;
    image: string | null;
    image_id: string | null;
    description: string | null;
    is_active: boolean;
    sort_order: number;
    parent_id: number | null;
    meta_title: string | null;
    meta_description: string | null;
    meta_keywords: string | null;
    meta_image: string | null;
    meta_robots: string;
    meta_canonical: string | null;
    meta_author: string | null;
    meta_open_graph_title: string | null;
    meta_open_graph_description: string | null;
    children?: Category[];
    created_at?: string;
    updated_at?: string;
}

export interface CategoryFormValues {
    title_en: string;
    title_ar: string;
    description: string;
    parent_id: string;
    sort_order: string;
    is_active: boolean;
    image: File | null;
    remove_image: boolean;
    meta_title: string;
    meta_description: string;
    meta_keywords: string;
    meta_image: string;
    meta_robots: string;
    meta_canonical: string;
    meta_author: string;
    meta_open_graph_title: string;
    meta_open_graph_description: string;
}

export type CategoryStatusFilter = 'all' | 'active' | 'inactive';

export interface FlattenedCategoryOption {
    category: Category;
    depth: number;
}

export const emptyCategoryFormValues: CategoryFormValues = {
    title_en: '',
    title_ar: '',
    description: '',
    parent_id: '',
    sort_order: '0',
    is_active: true,
    image: null,
    remove_image: false,
    meta_title: '',
    meta_description: '',
    meta_keywords: '',
    meta_image: '',
    meta_robots: 'index, follow',
    meta_canonical: '',
    meta_author: '',
    meta_open_graph_title: '',
    meta_open_graph_description: '',
};

export function categoryToFormValues(category: Category): CategoryFormValues {
    return {
        title_en: category.title_en ?? '',
        title_ar: category.title_ar ?? '',
        description: category.description ?? '',
        parent_id: category.parent_id ? String(category.parent_id) : '',
        sort_order: String(category.sort_order ?? 0),
        is_active: Boolean(category.is_active),
        image: null,
        remove_image: false,
        meta_title: category.meta_title ?? '',
        meta_description: category.meta_description ?? '',
        meta_keywords: category.meta_keywords ?? '',
        meta_image: category.meta_image ?? '',
        meta_robots: category.meta_robots || 'index, follow',
        meta_canonical: category.meta_canonical ?? '',
        meta_author: category.meta_author ?? '',
        meta_open_graph_title: category.meta_open_graph_title ?? '',
        meta_open_graph_description: category.meta_open_graph_description ?? '',
    };
}

export function getCategoryDisplayTitle(
    category: Category,
    isArabic: boolean,
): { primary: string; secondary: string | null } {
    const en = category.title_en?.trim() || null;
    const ar = category.title_ar?.trim() || null;

    if (isArabic) {
        return {
            primary: ar ?? en ?? category.slug,
            secondary: ar && en ? en : null,
        };
    }

    return {
        primary: en ?? ar ?? category.slug,
        secondary: en && ar ? ar : null,
    };
}

export function flattenCategories(
    categories: Category[],
    depth = 0,
): FlattenedCategoryOption[] {
    const result: FlattenedCategoryOption[] = [];

    for (const category of categories) {
        result.push({ category, depth });
        if (category.children && category.children.length > 0) {
            result.push(...flattenCategories(category.children, depth + 1));
        }
    }

    return result;
}

export function getDescendantIds(category: Category): Set<number> {
    const ids = new Set<number>([category.id]);

    for (const child of category.children ?? []) {
        for (const id of getDescendantIds(child)) {
            ids.add(id);
        }
    }

    return ids;
}

export function countDescendants(category: Category): number {
    let count = 0;

    for (const child of category.children ?? []) {
        count += 1 + countDescendants(child);
    }

    return count;
}

export function collectCategoryIds(categories: Category[]): number[] {
    const ids: number[] = [];

    for (const category of categories) {
        ids.push(category.id);
        if (category.children && category.children.length > 0) {
            ids.push(...collectCategoryIds(category.children));
        }
    }

    return ids;
}

export function filterCategoryTree(
    categories: Category[],
    query: string,
    status: CategoryStatusFilter,
): Category[] {
    const normalizedQuery = query.trim().toLowerCase();

    const matchesSelf = (category: Category): boolean => {
        const matchesStatus =
            status === 'all' ||
            (status === 'active' && category.is_active) ||
            (status === 'inactive' && !category.is_active);

        if (!matchesStatus) {
            return false;
        }

        if (!normalizedQuery) {
            return true;
        }

        return [
            category.title_en,
            category.title_ar,
            category.slug,
            category.description,
        ].some((value) => value?.toLowerCase().includes(normalizedQuery));
    };

    const filterNode = (category: Category): Category | null => {
        const filteredChildren = (category.children ?? [])
            .map(filterNode)
            .filter((child): child is Category => child !== null);

        if (matchesSelf(category) || filteredChildren.length > 0) {
            return {
                ...category,
                children: filteredChildren,
            };
        }

        return null;
    };

    return categories
        .map(filterNode)
        .filter((category): category is Category => category !== null);
}
