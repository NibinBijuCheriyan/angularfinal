import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { FilterComponent } from '../filter/filter.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, FilterComponent, HeaderComponent],
  template: `
    <app-header></app-header>
    <div class="container py-4">
      <div class="row">
        <div class="col-lg-3 mb-4">
          <app-filter (categoryChange)="onCategoryChange($event)" (searchChange)="onSearchChange($event)"></app-filter>
        </div>
        <div class="col-lg-9">
          <div *ngIf="loading" class="text-center py-5">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
          </div>

          <div *ngIf="!loading && filteredProducts.length === 0" class="text-center py-5">
            <h3>No products found</h3>
            <p class="text-muted">Try adjusting your search or filters</p>
          </div>

          <div *ngIf="!loading && filteredProducts.length > 0" class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
            <div class="col" *ngFor="let product of filteredProducts">
              <app-product-card [product]="product" (addToCart)="onAddToCart($event)"></app-product-card>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  loading = true;
  currentCategory = '';
  searchTerm = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.fetchProducts();
  }

  fetchProducts() {
    this.loading = true;
    this.cdr.detectChanges();
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  onCategoryChange(category: string) {
    this.currentCategory = category;
    this.applyFilters();
  }

  onSearchChange(term: string) {
    this.searchTerm = term.toLowerCase();
    this.applyFilters();
  }

  applyFilters() {
    this.filteredProducts = this.products.filter(product => {
      const matchesCategory = this.currentCategory ? product.category === this.currentCategory : true;
      const matchesSearch = product.title.toLowerCase().includes(this.searchTerm);
      return matchesCategory && matchesSearch;
    });
  }

  onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
