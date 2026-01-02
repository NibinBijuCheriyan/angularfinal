import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="card h-100 shadow-sm product-card">
      <div class="position-relative overflow-hidden p-3 text-center" style="height: 200px; cursor: pointer;" [routerLink]="['/product', product.id]">
        <img [src]="product.image" [alt]="product.title" class="img-fluid" style="max-height: 100%; object-fit: contain;">
      </div>
      <div class="card-body d-flex flex-column">
        <h6 class="card-title text-truncate" [title]="product.title">
          <a [routerLink]="['/product', product.id]" class="text-decoration-none text-dark">
            {{ product.title }}
          </a>
        </h6>
        <div class="mt-auto">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="h5 mb-0 text-primary">\${{ product.price }}</span>
            <div class="small text-warning">
              <i class="bi bi-star-fill"></i> {{ product.rating.rate }} ({{ product.rating.count }})
            </div>
          </div>
          <button class="btn btn-primary w-100" (click)="onAddToCart($event)">
            <i class="bi bi-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card { transition: transform 0.2s; }
    .product-card:hover { transform: translateY(-5px); }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  onAddToCart(event: Event) {
    event.stopPropagation(); // Prevent navigation to details
    event.preventDefault();
    this.addToCart.emit(this.product);
  }
}
