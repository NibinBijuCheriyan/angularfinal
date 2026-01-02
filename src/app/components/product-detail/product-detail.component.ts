import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent],
  template: `
    <app-header></app-header>
    <div class="container py-4">
      <div *ngIf="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-2 text-muted">Fetching product info...</p>
      </div>

      <div *ngIf="error" class="alert alert-danger text-center">
        {{ error }}
        <div class="mt-3">
            <a routerLink="/" class="btn btn-outline-dark">Back to Home</a>
        </div>
      </div>

      <div *ngIf="product" class="row align-items-center">
        <div class="col-md-6 mb-4 mb-md-0 text-center">
          <img [src]="product.image" [alt]="product.title" class="img-fluid rounded shadow-sm" style="max-height: 400px;">
        </div>
        <div class="col-md-6">
          <div class="badge bg-secondary mb-2">{{ product.category | titlecase }}</div>
          <h1 class="display-5 fw-bold mb-3">{{ product.title }}</h1>
          <div class="mb-3 text-warning fs-5">
            <i class="bi bi-star-fill"></i> {{ product.rating.rate }} 
            <span class="text-muted fs-6">({{ product.rating.count }} reviews)</span>
          </div>
          <h2 class="text-primary mb-4">\${{ product.price }}</h2>
          <p class="lead text-muted mb-4">{{ product.description }}</p>
          <div class="d-flex gap-2">
            <button class="btn btn-primary btn-lg px-4" (click)="addToCart(product)">
              <i class="bi bi-cart-plus me-2"></i> Add to Cart
            </button>
            <a routerLink="/" class="btn btn-outline-dark btn-lg px-4">Continue Shopping</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));

      if (id) {
        this.loading = true;
        this.error = '';
        this.cdr.detectChanges();

        const request = this.productService.getProductById(id);

        request.subscribe({
          next: (p) => {
            this.product = p;
            this.loading = false;
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error loading product:', err);
            this.error = 'Failed to load product. API might be down or blocked.';
            this.loading = false;
            this.cdr.detectChanges();
          }
        });

      } else {
        this.error = 'Invalid Product ID';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
