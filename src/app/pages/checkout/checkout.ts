import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, CurrencyPipe, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})

export class Checkout {

  customer = {
    name: '',
    email: '',
    address: '',
    city: '',
    postalCode: ''
  };

  orderCompleted = false;

  constructor(public cartService: CartService) {}

  placeOrder(): void {

    if (this.cartService.items().length === 0) {
      return;
    }

    this.orderCompleted = true;

    this.cartService.clearCart();

  }

}