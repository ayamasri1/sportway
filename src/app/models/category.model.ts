export interface Category{
    id: string;
    name: string;
    slug: string;
    image_url: string | null;
    sort_order: number;
    created_at: string
}

export interface Subcategory{
    id: string;
    category_id: string;
    name: string;
    slug: string;
    sort_order: number;
    created_at: string
}