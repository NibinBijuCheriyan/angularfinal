import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from './product.service';

export interface CartItem extends Product {
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartKey = 'ecommerce_cart';
    private cartItems = new BehaviorSubject<CartItem[]>([]);
    cartItems$ = this.cartItems.asObservable();

    constructor() {
        this.loadCart();
    }

    private loadCart() {
        const savedCart = localStorage.getItem(this.cartKey);
        if (savedCart) {
            this.cartItems.next(JSON.parse(savedCart));
        }
    }

    private saveCart(items: CartItem[]) {
        localStorage.setItem(this.cartKey, JSON.stringify(items));
        this.cartItems.next(items);
    }

    addToCart(product: Product) {
        const currentItems = this.cartItems.value;
        const existingItem = currentItems.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += 1;
            this.saveCart([...currentItems]);
        } else {
            this.saveCart([...currentItems, { ...product, quantity: 1 }]);
        }
    }

    removeFromCart(productId: number) {
        const currentItems = this.cartItems.value.filter(item => item.id !== productId);
        this.saveCart(currentItems);
    }

    updateQuantity(productId: number, quantity: number) {
        const currentItems = this.cartItems.value;
        const item = currentItems.find(i => i.id === productId);
        if (item) {
            if (quantity > 0) {
                item.quantity = quantity;
                this.saveCart([...currentItems]);
            } else {
                this.removeFromCart(productId);
            }
        }
    }

    clearCart() {
        this.saveCart([]);
    }

    getCartCount(): number {
        return this.cartItems.value.reduce((acc, item) => acc + item.quantity, 0);
    }

    getTotalPrice(): number {
        return this.cartItems.value.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    }
}
