import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { CatalogService } from '../../../core/services/catalog.service';
import { StoreSettingsService } from '../../../core/services/store-settings.service';
import { ProductWithDetails } from '../../../models/product.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  private readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);
  private readonly cart = inject(CartService);
  private readonly destroyRef = inject(DestroyRef);

  readonly product = input.required<ProductWithDetails>();
  protected readonly added = signal(false);
  private addedTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.addedTimer) clearTimeout(this.addedTimer);
    });
  }

  protected readonly imageUrl = computed(() => {
    const p = this.product();
    const productImg = p.images?.find((img) => img.url.trim().length > 0)?.url;
    if (productImg) return productImg;
    return p.variants?.find((v) => v.image_url?.trim())?.image_url ?? null;
  });

  protected readonly isOnSale = computed(() =>
    this.catalog.isOnSale(this.product())
  );

  protected readonly isNew = computed(() =>
    this.catalog.isNew(this.product())
  );

  protected readonly discountPercent = computed(() => {
    const p = this.product();
    if (!this.isOnSale() || p.sale_price === null || p.price <= 0) {
      return null;
    }
    return p.sale_price;
  });

  protected readonly effectivePrice = computed(() =>
    this.catalog.getEffectivePrice(this.product())
  );

  protected readonly formattedPrice = computed(() =>
    this.storeSettings.formatPrice(this.effectivePrice())
  );

  protected readonly formattedOriginalPrice = computed(() =>
    this.storeSettings.formatPrice(this.product().price)
  );

  protected readonly totalStock = computed(() => {
    const variants = this.product().variants ?? [];
    if (variants.length === 0) return null;
    return variants.reduce((sum, v) => sum + v.stock, 0);
  });

  protected readonly isLowStock = computed(() => {
    const stock = this.totalStock();
    return stock !== null && this.storeSettings.isLowStock(stock);
  });

  protected readonly variantColors = computed(() => {
     const colors = (this.product().variants ?? [])
       .map((v) => v.color?.trim())
       .filter((c): c is string => Boolean(c));
     return new Set(colors);
  });
}
