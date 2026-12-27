export interface Banner {
    id: number;
    title: string;
    description: string | null;
    image: string;
    image_id: string;
    button_text: string | null;
    button_url: string | null;
    sort_order: number;
    is_active: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface BannerFormValues {
    title: string;
    description: string;
    button_text: string;
    button_url: string;
    sort_order: string;
    is_active: boolean;
    image: File | null;
}

export type BannerStatusFilter = 'all' | 'active' | 'inactive';

export const emptyBannerFormValues: BannerFormValues = {
    title: '',
    description: '',
    button_text: '',
    button_url: '',
    sort_order: '0',
    is_active: true,
    image: null,
};

export function bannerToFormValues(banner: Banner): BannerFormValues {
    return {
        title: banner.title ?? '',
        description: banner.description ?? '',
        button_text: banner.button_text ?? '',
        button_url: banner.button_url ?? '',
        sort_order: String(banner.sort_order ?? 0),
        is_active: Boolean(banner.is_active),
        image: null,
    };
}
