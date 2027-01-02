import { Category } from "./category";
import { Place } from "./place";

export interface AdImage {
    id: number;
    ad_id: number;
    image: string | null;
    image_id: string | null;
    type: string;
    size: string | null;
}

export interface Ad {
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
    images: AdImage[];
    category:Category;
    place:Place
}