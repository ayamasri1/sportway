export interface StoreSettings {
  id: string;
  whatsapp_number: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  tiktok_url: string | null;
  whish_instructions: string | null;
  whish_number: string | null;
  low_stock_threshold: number;
  new_duration_days: number;
  delivery_fee: number;
  currency: string;
  admin_email: string | null;
  promo_banner_text: string | null;
  promo_banner_active: boolean;
}