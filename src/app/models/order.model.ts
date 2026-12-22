export type OrderStatus = 'pending' | ' processing' | 'shipped' | 'delivered' | 'cancelled';

export type PaymentMethod = 'cod' | 'whish';

export interface Order{
    id: string;
    order_number: string;
    status: OrderStatus;
    payment_method: PaymentMethod;
    customer_name: string;
    customer_phone: string;
    customer_email: string | null;
    country: string;
    city: string;
    area: string | null;
    address: string;
    notes: string | null;
    subtotal: number;
    discount: number;
    promo_code: string | null;
    delivery_fee: number
}

export interface OrderItem{
    id: string;
    order_id: string;
    product_id: string;
    variant_id: string | null;
    product_name: string;
    color: string | null;
    style: string | null;
    size: string | null;
    sku: string | null;
    unit_price: number;
    original_price: number | null;
    quantity: number;
    line_total : number;
    image_url: string | null
}