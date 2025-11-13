import { Component, Signal } from '@angular/core';
import { ProductDetailsComponent } from "../product-details/product-details.component";
import { ProductsService } from '../services/products.service';
import { IProduct } from '../product.model';

@Component({
  selector: 'bot-catalog',
  imports: [ProductDetailsComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css'
})

export class CatalogComponent {
  products!: Signal<IProduct[]>;

  constructor (private productService : ProductsService){
  }

  ngOnInit(){
    this.products = this.productService.getProducts();
  }
}
