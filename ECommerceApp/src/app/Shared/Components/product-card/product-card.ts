import { Component, input, Input, InputSignal } from '@angular/core';
import { IProduct } from '../../Models/IProduct';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  //@Input() product: IProduct = {} as IProduct;

  product: InputSignal<IProduct> = input.required<IProduct>();




}
