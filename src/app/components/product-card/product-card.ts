import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})

export class ProductCard {

  @Input({ required: true })
  product!: Product;

  @Output()
  add = new EventEmitter<Product>();

  addProduct(): void {
    this.add.emit(this.product);
  }

}