import { Product, ProductVariant } from './product.model';

export interface CartItem {
  product: Product;
  variant: ProductVariant | null;
  quantity: number;
}
