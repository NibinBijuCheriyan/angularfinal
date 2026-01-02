import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { HeaderComponent } from '../header/header.component';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, RouterModule, HeaderComponent],
    template: `
    <app-header></app-header>
    <div class="container py-4">
      <h2 class="mb-4">Shopping Cart</h2>

      <div *ngIf="cartItems.length === 0" class="text-center py-5">
        <div class="mb-3"><i class="bi bi-cart-x display-1 text-muted"></i></div>
        <h3>Your cart is empty</h3>
        <p class="text-muted">Looks like you haven't added anything to your cart yet.</p>
        <a routerLink="/" class="btn btn-primary mt-3">Start Shopping</a>
      </div>

      <div *ngIf="cartItems.length > 0" class="row">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm mb-4">
            <div class="card-body p-0">
              <div class="table-responsive">
                <table class="table table-hover align-middle mb-0">
                  <thead class="bg-light">
                    <tr>
                      <th scope="col" class="border-0 p-3">Product</th>
                      <th scope="col" class="border-0 p-3">Price</th>
                      <th scope="col" class="border-0 p-3">Quantity</th>
                      <th scope="col" class="border-0 p-3">Total</th>
                      <th scope="col" class="border-0 p-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let item of cartItems">
                      <td class="p-3">
                        <div class="d-flex align-items-center">
                          <img [src]="item.image" [alt]="item.title" class="img-fluid rounded me-3" style="width: 50px; height: 50px; object-fit: contain;">
                          <span class="fw-bold text-truncate" style="max-width: 200px;">{{ item.title }}</span>
                        </div>
                      </td>
                      <td class="p-3">\${{ item.price }}</td>
                      <td class="p-3">
                        <div class="input-group input-group-sm" style="width: 100px;">
                          <button class="btn btn-outline-secondary" type="button" (click)="updateQuantity(item.id, item.quantity - 1)">-</button>
                          <input type="text" class="form-control text-center" [value]="item.quantity" readonly>
                          <button class="btn btn-outline-secondary" type="button" (click)="updateQuantity(item.id, item.quantity + 1)">+</button>
                        </div>
                      </td>
                      <td class="p-3 fw-bold">\${{ (item.price * item.quantity).toFixed(2) }}</td>
                      <td class="p-3 text-end">
                        <button class="btn btn-sm btn-outline-danger" (click)="removeItem(item.id)">
                          <i class="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm">
            <div class="card-body">
              <h5 class="card-title mb-4">Order Summary</h5>
              <div class="d-flex justify-content-between mb-2">
                <span class="text-muted">Subtotal</span>
                <span class="fw-bold">\${{ getTotal().toFixed(2) }}</span>
              </div>
              <div class="d-flex justify-content-between mb-4">
                <span class="text-muted">Shipping</span>
                <span class="text-success">Free</span>
              </div>
              <hr>
              <div class="d-flex justify-content-between mb-4">
                <span class="h5">Total</span>
                <span class="h5">\${{ getTotal().toFixed(2) }}</span>
              </div>
              <button class="btn btn-dark w-100 py-2">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
    cartItems: CartItem[] = [];

    constructor(private cartService: CartService) { }

    ngOnInit() {
        this.cartService.cartItems$.subscribe(items => {
            this.cartItems = items;
        });
    }

    updateQuantity(id: number, qty: number) {
        this.cartService.updateQuantity(id, qty);
    }

    removeItem(id: number) {
        this.cartService.removeFromCart(id);
    }

    getTotal(): number {
        return this.cartService.getTotalPrice();
    }
}
