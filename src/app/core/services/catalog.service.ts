import { Injectable } from '@angular/core';
import {
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  MOCK_PRODUCT_IMAGES,
  MOCK_PRODUCT_VARIANTS,
  MOCK_SUBCATEGORIES,
} from '../data/mock-data';
import { Category, Subcategory } from '../../models/category.model';
import {
  Product,
  ProductVariant,
  ProductWithDetails,
} from '../../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  getCategories(): Category[] {
    return [...MOCK_CATEGORIES].sort((a, b) => a.sort_order - b.sort_order);
  }

  getSubcategories(categoryId?: string): Subcategory[] {
    const list = categoryId
      ? MOCK_SUBCATEGORIES.filter((sub) => sub.category_id === categoryId)
      : MOCK_SUBCATEGORIES;

    return [...list].sort((a, b) => a.sort_order - b.sort_order);
  }

  getProducts(): ProductWithDetails[] {
    return MOCK_PRODUCTS.filter((p) => p.is_active).map((p) =>
      this.enrichProduct(p)
    );
  }

  getFeaturedProducts(): ProductWithDetails[] {
    return this.getProducts().filter((p) => p.is_featured);
  }

  getNewCollectionProducts(): ProductWithDetails[] {
    return this.getProducts().filter((p) => this.isNew(p));
  }

  getProductsByCategory(categorySlug: string): ProductWithDetails[] {
    const category = MOCK_CATEGORIES.find((c) => c.slug === categorySlug);
    if (!category) return [];

    return this.getProducts().filter((p) => p.category_id === category.id);
  }

  getProductBySlug(slug: string): ProductWithDetails | undefined {
    return this.getProducts().find((p) => p.slug === slug);
  }

  isOnSale(product: Product): boolean {
    if (product.sale_price === null || product.sale_price >= product.price) {
      return false;
    }
    const now = Date.now();
    if (
      product.sale_starts_at &&
      new Date(product.sale_starts_at).getTime() > now
    ) {
      return false;
    }
    if (
      product.sale_ends_at &&
      new Date(product.sale_ends_at).getTime() < now
    ) {
      return false;
    }
    return true;
  }

  isNew(product: Product): boolean {
    if (!product.is_new_collection) return false;
    if (!product.new_until) return true;
    return new Date(product.new_until).getTime() >= Date.now();
  }

  getEffectivePrice(
    product: Product,
    variant?: ProductVariant | null
  ): number {
    if (variant?.price !== null && variant?.price !== undefined) {
      return variant.price;
    }
    return this.isOnSale(product) && product.sale_price !== null
      ? product.sale_price
      : product.price;
  }

  private enrichProduct(product: Product): ProductWithDetails {
    return {
      ...product,
      category: MOCK_CATEGORIES.find((c) => c.id === product.category_id),
      subcategory: product.subcategory_id
        ? (MOCK_SUBCATEGORIES.find((s) => s.id === product.subcategory_id) ??
          null)
        : null,
      variants: MOCK_PRODUCT_VARIANTS.filter(
        (v) => v.product_id === product.id
      ),
      images: MOCK_PRODUCT_IMAGES.filter(
        (img) => img.product_id === product.id
      ).sort((a, b) => a.sort_order - b.sort_order),
    };
  }
}
