import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductServiceTs } from '../../Core/services/product-service.ts';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-product-categories',
  imports: [NgClass],
  templateUrl: './product-categories.html',
  styleUrl: './product-categories.css',
})
export default class ProductCategories implements OnInit{
  loading = true;
  
    categories = [
    { key: 'jewelery',          name: 'Jewelery',         icon: '💍', cssClass: 'jewelery',    count: 0 },
    { key: 'electronics',       name: 'Electronics',      icon: '📱', cssClass: 'electronics', count: 0 },
    { key: "men's clothing",    name: "Men's clothing",   icon: '👔', cssClass: 'mens',         count: 0 },
    { key: "women's clothing",  name: "Women's clothing", icon: '🧕', cssClass: 'womens',       count: 0 },
  ];

  constructor(private readonly productService: ProductServiceTs,
              private readonly router: Router ) { }
  
  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: (result) => {
        this.categories = this.categories.map(cat => ({
          ...cat,
          count: result.filter(p => p.category == cat.key).length
        }))
      },
      error: (error) => console.log(error)
      
    });
    this.loading = false
  }

  goToCategory(key: string) {
    this.router.navigate(['/products'], { queryParams: { category: key } });
  }
}
