import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product/product';
import { CartService } from '../../services/cart/cart';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class Products {

  products: Product[] = [];
  searchTerm = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {
    this.products = this.productService.getProducts();
  }

  get filteredProducts(): Product[] {

    return this.products.filter(product =>
      product.name
        .toLowerCase()
        .includes(this.searchTerm.toLowerCase())
    );

  }

  addToCart(product: Product): void {

    this.cartService.addToCart(product);

    alert('Producto agregado al carrito');

  }

}