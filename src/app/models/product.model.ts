import { Category, Subcategory } from "./category.model";

export interface Product{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    brand: string | null;
    sku: string | null;
    category_id: string;
    subcategory_id: string | null;
    price: number;
    sale_price: number | null;
    sale_starts_at: string | null;
    sale_ends_at: string | null;
    is_new_collection: boolean;
    new_until: string | null;
    is_active: boolean;
    is_featured: boolean;
    sales_count: number;
    tags: string[];
    created_at: string;
    updated_at: string
}

export interface ProductVariant{
    id: string;
    product_id: string;
    color: string | null;
    style: string | null;
    size: string | null;
    sku: string | null;
    price: number | null; //null falls back to Product.price
    stock: number;
    image_url: string | null;
    created_at: string
}

export interface ProductImage{
    id: string;
    product_id: string;
    url: string;
    sort_order: number
}

// Optional helper for UI pages that load a product with its related rows

export interface ProductWithDetails extends Product{
    category?: Category;
    subcategory?: Subcategory | null;
    variants?: ProductVariant[];
    images?: ProductImage[]
}