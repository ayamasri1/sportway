import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { StoreSettingsService } from '../../../core/services/store-settings.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  private readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);
  protected readonly settings = this.storeSettings.getSettings();
  protected readonly categories = this.catalog.getCategories();
  protected readonly currentYear = new Date().getFullYear();

  protected get whatsappHref(): string | null {
    const num = this.settings.whatsapp_number?.replace(/\D/g, '');
    return num ? `https://wa.me/${num}` : null;
  }
}
