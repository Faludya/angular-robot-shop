import { Component, input } from '@angular/core';
import { IProduct } from '../product.model';
import { CurrencyPipe } from '@angular/common';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'bot-cart-item',
  imports: [CurrencyPipe],
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.css'
})
export class CartItemComponent {
  product = input.required<IProduct>();

  constructor(private cartService : CartService){

  }

  getImageUrl(product : IProduct){
    return '/images/robot-parts/' + product.imageName;
  }

  removeFromCart(){
    this.cartService.removeFromCart(this.product());
  }
}
