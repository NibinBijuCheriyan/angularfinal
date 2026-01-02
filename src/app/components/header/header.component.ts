import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterModule, CommonModule],
    template: `
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
      <div class="container">
        <a class="navbar-brand fw-bold" routerLink="/">
          <i class="bi bi-shop me-2"></i>FakeStore
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link active" routerLink="/">Home</a>
            </li>
          </ul>
          <div class="d-flex">
            <a routerLink="/cart" class="btn btn-outline-light position-relative">
              <i class="bi bi-cart-fill me-2"></i>Cart
              <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" *ngIf="(cartCount$ | async) as count">
                {{ count }}
                <span class="visually-hidden">unread messages</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  `,
    styles: [`
    .navbar { box-shadow: 0 2px 4px rgba(0,0,0,.1); }
  `]
})
export class HeaderComponent implements OnInit {
    cartCount$!: Observable<number>;

    constructor(private cartService: CartService) { }

    ngOnInit() {
        this.cartCount$ = this.cartService.cartItems$.pipe(
            map(items => items.reduce((acc, item) => acc + item.quantity, 0))
        );
    }
}
