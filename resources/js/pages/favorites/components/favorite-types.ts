import type { HomeAd } from '@/pages/home/components/home-types';

export interface FavoriteItem {
    id: number;
    user_id: number | null;
    ad_id: number;
    device_id: string | null;
    created_at: string;
    updated_at: string;
    ad: HomeAd | null;
}

export interface PaginatedFavorites {
    current_page: number;
    data: FavoriteItem[];
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    prev_page_url: string | null;
    next_page_url: string | null;
}

export type FavoriteAdTypeFilter = 'all' | 'free' | 'paid';

export type FavoriteViewMode = 'grid' | 'list';

export function formatFavoriteSavedDate(
    dateString: string | undefined,
    isArabic: boolean,
): string | null {
    if (!dateString) {
        return null;
    }

    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) {
        return null;
    }

    return parsed.toLocaleDateString(isArabic ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}
