import { Category, Subcategory } from '../../models/category.model';
import { Product, ProductImage, ProductVariant } from '../../models/product.model';
import { PromoCode } from '../../models/promo.model';
import { StoreSettings } from '../../models/store-settings.model';

export const MOCK_STORE_SETTINGS: StoreSettings = {
  id: 'settings-1',
  whatsapp_number: '96100000000',
  instagram_url: 'https://instagram.com/',
  facebook_url: 'https://facebook.com/',
  tiktok_url: 'https://tiktok.com/',
  whish_instructions: 'Transfer the total amount to the Whish number below and share your screenshot on WhatsApp.',
  whish_number: '00 000 000',
  low_stock_threshold: 5,
  new_duration_days: 30,
  delivery_fee: 4,
  currency: 'USD',
  admin_email: 'admin@sportsway.example',
  promo_banner_text: 'NEW COLLECTION OUT NOW — USE CODE WELCOME10 FOR 10% OFF',
  promo_banner_active: true,
};

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat-apparel',
    name: 'Apparel',
    slug: 'apparel',
    image_url: null,
    sort_order: 1,
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'cat-gear',
    name: 'Training Gear',
    slug: 'training-gear',
    image_url: null,
    sort_order: 2,
    created_at: '2026-12-01T10:00:00Z',
  },
];

export const MOCK_SUBCATEGORIES: Subcategory[] = [
  {
    id: 'sub-tees',
    category_id: 'cat-apparel',
    name: 'Performance Tees',
    slug: 'performance-tees',
    sort_order: 1,
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'sub-bags',
    category_id: 'cat-gear',
    name: 'Gym Bags',
    slug: 'gym-bags',
    sort_order: 1,
    created_at: '2026-12-01T10:00:00Z',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Apex Performance Tee',
    slug: 'apex-performance-tee',
    description: 'Lightweight moisture-wicking training shirt designed for high-intensity sessions.',
    brand: 'Sports Way',
    sku: 'SW-TEE-001',
    category_id: 'cat-apparel',
    subcategory_id: 'sub-tees',
    price: 28,
    sale_price: 22,
    sale_starts_at: '2026-12-01T00:00:00Z',
    sale_ends_at: '2027-01-31T23:59:59Z',
    is_new_collection: true,
    new_until: '2027-01-15T23:59:59Z',
    is_active: true,
    is_featured: true,
    sales_count: 42,
    tags: ['training', 'breathable', 'new'],
    created_at: '2026-12-01T10:00:00Z',
    updated_at: '2026-12-10T10:00:00Z',
  },
  {
    id: 'prod-2',
    name: 'Pro Steel Duffel Bag',
    slug: 'pro-steel-duffel-bag',
    description: 'Durable 40L duffel bag with ventilated shoe compartment and reinforced base.',
    brand: 'Sports Way',
    sku: 'SW-BAG-001',
    category_id: 'cat-gear',
    subcategory_id: 'sub-bags',
    price: 55,
    sale_price: null,
    sale_starts_at: null,
    sale_ends_at: null,
    is_new_collection: false,
    new_until: null,
    is_active: true,
    is_featured: true,
    sales_count: 19,
    tags: ['gym', 'bag', 'essentials'],
    created_at: '2026-11-20T10:00:00Z',
    updated_at: '2026-12-05T10:00:00Z',
  },
];

export const MOCK_PRODUCT_VARIANTS: ProductVariant[] = [
  {
    id: 'var-1',
    product_id: 'prod-1',
    color: 'Black',
    style: 'Short Sleeve',
    size: 'M',
    sku: 'SW-TEE-001-BLK-M',
    price: null,
    stock: 14,
    image_url: 'https://id-preview--36e1cb06-1d87-4d03-9173-acc44e53b649.lovable.app/__l5e/assets-v1/529c5761-615f-482c-9401-dc1b9d15dff2/p-jacket-red.jpg',
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'var-2',
    product_id: 'prod-1',
    color: 'White',
    style: 'Short Sleeve',
    size: 'L',
    sku: 'SW-TEE-001-WHT-L',
    price: null,
    stock: 3,
    image_url: 'https://id-preview--36e1cb06-1d87-4d03-9173-acc44e53b649.lovable.app/__l5e/assets-v1/6f759e6d-2a91-4f25-9a21-66ef1785498a/p-polo-white.jpg',
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'var-3',
    product_id: 'prod-2',
    color: 'Steel Grey',
    style: '40L',
    size: 'One Size',
    sku: 'SW-BAG-001-STL',
    price: null,
    stock: 8,
    image_url: null,
    created_at: '2026-11-20T10:00:00Z',
  },
];

export const MOCK_PRODUCT_IMAGES: ProductImage[] = [
  { id: 'img-1', product_id: 'prod-1', url: '', sort_order: 1 },
  { id: 'img-2', product_id: 'prod-2', url: '', sort_order: 1 },
];

export const MOCK_PROMO_CODES: PromoCode[] = [
  {
    id: 'promo-1',
    code: 'WELCOME10',
    discount_type: 'percentage',
    discount_value: 10,
    min_order_value: 25,
    max_discount: 20,
    starts_at: '2026-12-01T00:00:00Z',
    expires_at: '2027-06-30T23:59:59Z',
    usage_limit: 500,
    used_count: 12,
    is_active: true,
    created_at: '2026-12-01T10:00:00Z',
  },
];
