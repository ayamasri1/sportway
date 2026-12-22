import { Injectable } from '@angular/core';
import { StoreSettings } from '../../models/store-settings.model';
import { MOCK_STORE_SETTINGS } from '../data/mock-data';

@Injectable({
  providedIn: 'root',
})
export class StoreSettingsService {
  readonly settings: StoreSettings = MOCK_STORE_SETTINGS;

  getSettings(): StoreSettings {
    return this.settings;
  }

  formatPrice(amount: number): string {
    return `${this.settings.currency} ${amount.toFixed(2)}`;
  }

  isLowStock(stock: number): boolean {
    return stock > 0 && stock <= this.settings.low_stock_threshold;
  }
}
