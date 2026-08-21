import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductServiceTs } from '../../Core/services/product-service';
import { IProduct } from '../../Shared/Models/IProduct';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  productDetails = signal<IProduct | null>(null);
  
  private activatedRoute = inject(ActivatedRoute);
  private productService = inject(ProductServiceTs);
  constructor() {
    console.log('🚀 Component Created Successfully!');
    this.activatedRoute.params.subscribe((params) => {
      const productId = (+params['id'])
      console.log(productId);
       this.productService.getById(productId).subscribe({
      next: (data) => { this.productDetails.set(data); console.log(data)},
      error: (err) => console.log(err)
    });
    });
   
  }

  

}


