import { Injectable } from '@angular/core';
import { Product } from '../../models/product';

@Injectable({
  providedIn: 'root'
})

export class ProductService {

  private products: Product[] = [

    {
      id: 1,
      name: 'Audífonos Bluetooth',
      description: 'Audífonos inalámbricos de alta calidad',
      price: 350,
      image: 'https://movicenter.com.pa/wp-content/uploads/2024/03/audifonos-bluetooth-1hora-tws-negros-aut205-6974368771053.webp',
      category: 'Electrónica',
      stock: 10
    },

    {
      id: 2,
      name: 'Teclado mecánico',
      description: 'Teclado mecánico para computadora',
      price: 899,
      image: 'https://cdn.shopify.com/s/files/1/0823/5050/6282/files/1_SD_1024x1024.jpg?v=1719475297',
      category: 'Accesorios',
      stock: 5
    },

    {
      id: 3,
      name: 'Mouse Gamer',
      description: 'Mouse con iluminación RGB',
      price: 399,
      image: 'https://m.media-amazon.com/images/I/61C7blR0ZAL._AC_.jpg',
      category: 'Accesorios',
      stock: 8
    },

    {
      id: 4,
      name: 'Monitor HD',
      description: 'Monitor para computadora',
      price: 2499,
      image: 'https://media.es.wired.com/photos/63b59dd32984c2acd03054a8/16:9/w_1280,c_limit/Samsung-%20Odyssey-Neo-G9-Gaming-Monitor-G95NC.png',
      category: 'Electrónica',
      stock: 4
    },

    {
      id: 5,
      name: 'Bocina Bluetooth',
      description: 'Bocina portátil inalámbrica',
      price: 750,
      image: 'https://tse3.mm.bing.net/th/id/OIP.0K5IXhneKqkUh2YnKvljuQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Audio',
      stock: 7
    },

    {
      id: 6,
      name: 'Mousepad Gamer',
      description: 'Alfombrilla para mouse',
      price: 350,
      image: 'https://tse2.mm.bing.net/th/id/OIP.IKmfmJK2_iQCSo0pWX0-kwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3',
      category: 'Accesorios',
      stock: 15
    }

  ];

  getProducts(): Product[] {
    return this.products;
  }

}