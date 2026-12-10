import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../../models/product';
import { CartItem } from '../../models/cart-item';

@Injectable({
  providedIn: 'root'
})

export class CartService {

  private cart = signal<CartItem[]>(this.loadCart());

  items = this.cart.asReadonly();

  itemCount = computed(() =>
    this.cart().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  total = computed(() =>
    this.cart().reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    )
  );

  private loadCart(): CartItem[] {
    try {
      const saved = localStorage.getItem('myshop-cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  private saveCart(): void {
    localStorage.setItem(
      'myshop-cart',
      JSON.stringify(this.cart())
    );
  }

  addToCart(product: Product): void {

    this.cart.update(items => {

      const existing = items.find(
        item => item.product.id === product.id
      );

      if (existing) {

        return items.map(item =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                )
              }
            : item
        );

      }

      return [
        ...items,
        {
          product,
          quantity: 1
        }
      ];

    });

    this.saveCart();
  }

  removeFromCart(id: number): void {

    this.cart.update(items =>
      items.filter(item => item.product.id !== id)
    );

    this.saveCart();
  }

  updateQuantity(id: number, quantity: number): void {

    this.cart.update(items =>
      items.map(item =>
        item.product.id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(quantity, item.product.stock)
              )
            }
          : item
      )
    );

    this.saveCart();
  }

  clearCart(): void {
    this.cart.set([]);
    this.saveCart();
  }

}