import { Component, inject, input, output, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CatalogService } from '../../../core/services/catalog.service';
import { Category } from '../../../models/category.model';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private readonly router = inject(Router);
  protected readonly catalog = inject(CatalogService);

  //Inputs from Navbar
  readonly isOpen = input.required<boolean>();
  readonly categories = input.required<Category[]>();

  //Outputs back to Navbar
  close = output<void>();
  search = output<string>();

  protected onSearch(event: Event, rawQuery: string) : void {
    event.preventDefault();
    this.search.emit(rawQuery);
    this.close.emit();
  }
}
