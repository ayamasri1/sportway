import { Component, inject } from '@angular/core';
import { CatalogService } from '../../core/services/catalog.service';
import { ProductCard } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly catalog = inject(CatalogService);
  protected readonly products = this.catalog.getProducts();
}
