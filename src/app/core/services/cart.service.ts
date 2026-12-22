import { Injectable, computed, inject, signal } from '@angular/core';
import { MOCK_PROMO_CODES } from '../data/mock-data';
import { CartItem } from '../../models/cart.model';
import { Product, ProductVariant } from '../../models/product.model';
import { PromoCode } from '../../models/promo.model';
import { StoreSettingsService } from './store-settings.service';
import { CatalogService } from './catalog.service';

export interface PromoResult {
  success: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly CART_STORAGE_KEY = 'sportsway_cart';
  private readonly PROMO_STORAGE_KEY = 'sportsway_promo';

  private readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);

  readonly items = signal<CartItem[]>(this.loadCart());
  readonly appliedPromo = signal<PromoCode | null>(this.loadPromo());

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.items().reduce(
      (sum, item) => sum + this.getUnitPrice(item) * item.quantity,
      0
    )
  );

  readonly discount = computed(() => {
    const promo = this.appliedPromo();
    const sub = this.subtotal();
    if (!promo || sub <= 0) return 0;

    if (promo.min_order_value !== null && sub < promo.min_order_value) {
      return 0;
    }

    let rawDiscount =
      promo.discount_type === 'percentage'
        ? sub * (promo.discount_value / 100)
        : promo.discount_value;

    if (promo.max_discount !== null) {
      rawDiscount = Math.min(rawDiscount, promo.max_discount);
    }

    return Math.round(Math.min(rawDiscount, sub) * 100) / 100;
  });

  readonly deliveryFee = computed(() =>
    this.items().length > 0 ? this.storeSettings.settings.delivery_fee : 0
  );

  readonly total = computed(() =>
    Math.max(0, Math.round((this.subtotal() - this.discount() + this.deliveryFee()) * 100) / 100)
  );

  getUnitPrice(item: CartItem): number {
    return this.catalog.getEffectivePrice(item.product, item.variant);
  }

  addItem(
    product: Product,
    variant: ProductVariant | null = null,
    quantity = 1
  ): void {
    if (quantity <= 0) return;
    if (variant && variant.stock <= 0) return;

    const variantId = variant?.id ?? null;

    this.items.update((current) => {
      const existingIndex = current.findIndex(
        (item) =>
          item.product.id === product.id &&
          (item.variant?.id ?? null) === variantId
      );

      if (existingIndex === -1) {
        const clampedQty = variant ? Math.min(quantity, variant.stock) : quantity;
        return [...current, { product, variant, quantity: clampedQty }];
      }

      return current.map((item, idx) => {
        if (idx !== existingIndex) return item;
        const nextQty = item.quantity + quantity;
        return {
          ...item,
          quantity: variant ? Math.min(nextQty, variant.stock) : nextQty,
        };
      });
    });

    this.saveCart();
  }

  updateQuantity(
    productId: string,
    variantId: string | null,
    quantity: number
  ): void {
    if (quantity <= 0) {
      this.removeItem(productId, variantId);
      return;
    }

    this.items.update((current) =>
      current.map((item) => {
        const matches =
          item.product.id === productId &&
          (item.variant?.id ?? null) === variantId;
        if (!matches) return item;

        const clampedQty = item.variant
          ? Math.min(quantity, item.variant.stock)
          : quantity;
        return { ...item, quantity: clampedQty };
      })
    );

    this.saveCart();
  }

  removeItem(productId: string, variantId: string | null): void {
    this.items.update((current) =>
      current.filter(
        (item) =>
          !(
            item.product.id === productId &&
            (item.variant?.id ?? null) === variantId
          )
      )
    );

    this.saveCart();
  }

  applyPromoCode(rawCode: string): PromoResult {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { success: false, message: 'Please enter a promo code.' };
    }

    const promo = MOCK_PROMO_CODES.find(
      (p) => p.code.toUpperCase() === normalized
    );
    if (!promo || !promo.is_active) {
      return { success: false, message: 'Invalid or inactive promo code.' };
    }

    const now = Date.now();
    if (promo.starts_at && new Date(promo.starts_at).getTime() > now) {
      return { success: false, message: 'This promo code is not active yet.' };
    }
    if (promo.expires_at && new Date(promo.expires_at).getTime() < now) {
      return { success: false, message: 'This promo code has expired.' };
    }
    if (promo.usage_limit !== null && promo.used_count >= promo.usage_limit) {
      return { success: false, message: 'This promo code has reached its usage limit.' };
    }
    if (
      promo.min_order_value !== null &&
      this.subtotal() < promo.min_order_value
    ) {
      return {
        success: false,
        message: `Minimum order of ${this.storeSettings.formatPrice(promo.min_order_value)} required.`,
      };
    }

    this.appliedPromo.set(promo);
    this.savePromo();
    return { success: true, message: `Promo code ${promo.code} applied!` };
  }

  removePromoCode(): void {
    this.appliedPromo.set(null);
    this.savePromo();
  }

  clearCart(): void {
    this.items.set([]);
    this.appliedPromo.set(null);
    this.saveCart();
    this.savePromo();
  }

  private saveCart(): void {
    try {
      localStorage.setItem(this.CART_STORAGE_KEY, JSON.stringify(this.items()));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(this.CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private savePromo(): void {
    try {
      const promo = this.appliedPromo();
      if (promo) {
        localStorage.setItem(this.PROMO_STORAGE_KEY, JSON.stringify(promo));
      } else {
        localStorage.removeItem(this.PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  private loadPromo(): PromoCode | null {
    try {
      const raw = localStorage.getItem(this.PROMO_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as PromoCode) : null;
    } catch {
      return null;
    }
  }
}
