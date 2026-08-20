import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink, RouterOutlet } from "@angular/router";
import { ProductServiceTs } from '../../Core/services/product-service';
import { IProduct } from '../../Shared/Models/IProduct.js';
import { ProductCard } from "../../Shared/Components/product-card/product-card";

@Component({
  selector: 'app-product-list',
  imports: [RouterLink, ProductCard, RouterOutlet],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  
  products: WritableSignal<IProduct[]> = signal([]); 
  constructor(private readonly productservice: ProductServiceTs)
  { }
   
  
  
  ngOnInit(): void {
    this.productservice.getAll().subscribe({
      next: (res) => this.products.set(res),
      error: (err) => console.log(err)

    });
  }

  

 

}
