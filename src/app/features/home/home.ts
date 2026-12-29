import { Component, inject } from '@angular/core';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { StoreSettingsService } from '../../core/services/store-settings.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);

  protected readonly settings = this.storeSettings.getSettings();
  protected readonly categories = this.catalog.getCategories();
  protected readonly featuredProducts = this.catalog.getFeaturedProducts().slice(0,8);
  protected readonly newCollectionProducts = this.catalog.getNewCollectionProducts().slice(0,8);
  protected readonly saleProducts = this.catalog.getProducts().filter((product) => this.catalog.isOnSale(product)).slice(0,8);
  
  protected readonly deliveryLabel = "Fast Local Delivery"

  protected get whatsappHref(): string | null {
    const num = this.settings.whatsapp_number?.replace(/\D/g, '');
    return num ? `https://wa.me/${num}` : null;
  }
}
