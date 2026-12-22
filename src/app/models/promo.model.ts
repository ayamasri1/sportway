export type DiscountType = 'percentage' | 'fixed';

export interface PromoCode {
    id: string;
    code: string;
    discount_type: DiscountType;
    discount_value: number;
    min_order_value: number | null;
    max_discount: number | null;
    starts_at: string | null;
    expires_at: string | null;
    usage_limit: number | null;
    used_count: number;
    is_active: boolean;
    created_at: string;
}

export interface PromoCodeRedemption {
    id: string;
    promo_code_id: string;
    order_id: string;
    customer_email: string | null;
    discount_applied: number;
    created_at: string;
}
