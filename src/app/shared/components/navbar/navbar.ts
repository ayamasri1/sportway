import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { StoreSettingsService } from '../../../core/services/store-settings.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly router = inject(Router);
  private readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);
  protected readonly cart = inject(CartService);
  protected readonly settings = this.storeSettings.getSettings();
  protected readonly navbarCategories = this.catalog.getCategories().slice(0, 5);
  protected readonly mobileMenuOpen = signal(false);

  protected onSearch(event: Event, rawQuery: string) : void {
    event.preventDefault();
    const query = rawQuery.trim();
    this.closeMobileMenu();
    this.router.navigate(['/shop'], {
      queryParams: query ? {q: query} : {},
    });
  }

  protected toggleMobileMenu() : void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu() : void {
    this.mobileMenuOpen.set(false);
  }
}
