import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { StoreSettingsService } from '../../../core/services/store-settings.service';
import { CartService } from '../../../core/services/cart.service';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Sidebar],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);
  private readonly storeSettings = inject(StoreSettingsService);
  protected readonly cart = inject(CartService);
  protected readonly settings = this.storeSettings.getSettings();
  protected readonly navbarCategories = this.catalog.getCategories().slice(0, 5);
  protected readonly mobileMenuOpen = signal(false);

  protected onSearch(rawQuery: string, event?: Event) : void {
    event?.preventDefault();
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
