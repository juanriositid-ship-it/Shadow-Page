import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})

export class Cart {

  constructor(public cartService: CartService) {}

  increase(id: number, quantity: number): void {

    this.cartService.updateQuantity(
      id,
      quantity + 1
    );

  }

  decrease(id: number, quantity: number): void {

    this.cartService.updateQuantity(
      id,
      quantity - 1
    );

  }

  remove(id: number): void {

    this.cartService.removeFromCart(id);

  }

}