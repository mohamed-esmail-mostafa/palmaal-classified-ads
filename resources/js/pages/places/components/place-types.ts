export interface Place {
    id: number;
    name_en: string | null;
    name_ar: string | null;
    slug: string;
    description: string | null;
    address: string | null;
    latitude: string | null;
    longitude: string | null;
    created_at?: string;
    updated_at?: string;
}

export interface PlaceFormValues {
    name_en: string;
    name_ar: string;
    description: string;
    address: string;
    latitude: string;
    longitude: string;
}

export type PlaceFilter = 'all' | 'mapped' | 'unmapped';

export const emptyPlaceFormValues: PlaceFormValues = {
    name_en: '',
    name_ar: '',
    description: '',
    address: '',
    latitude: '',
    longitude: '',
};

export function placeToFormValues(place: Place): PlaceFormValues {
    return {
        name_en: place.name_en ?? '',
        name_ar: place.name_ar ?? '',
        description: place.description ?? '',
        address: place.address ?? '',
        latitude: place.latitude ?? '',
        longitude: place.longitude ?? '',
    };
}

export function getPlaceDisplayName(
    place: Place,
    isArabic: boolean,
): { primary: string; secondary: string | null } {
    const en = place.name_en?.trim() || null;
    const ar = place.name_ar?.trim() || null;

    if (isArabic) {
        return {
            primary: ar ?? en ?? place.slug,
            secondary: ar && en ? en : null,
        };
    }

    return {
        primary: en ?? ar ?? place.slug,
        secondary: en && ar ? ar : null,
    };
}

export function hasCoordinates(place: Place): boolean {
    return Boolean(place.latitude?.trim() && place.longitude?.trim());
}

export function getGoogleMapsUrl(latitude: string, longitude: string): string {
    const query = encodeURIComponent(`${latitude.trim()},${longitude.trim()}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
