import { Component, OnInit } from '@angular/core';
import { ProductServiceTs } from '../../Core/services/product-service.ts';
import { IProduct } from '../../Shared/Models/IProduct.js';
import { Router, RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [SlicePipe, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featuredProducts: IProduct[] = [];
  totalProducts = 0;
  loading = true;

  categories = [
    { name: 'jewelery',          icon: '💍', count: 0 },
    { name: 'electronics',       icon: '📱', count: 0 },
    { name: "men's clothing",    icon: '👔', count: 0 },
    { name: "women's clothing",  icon: '🧕', count: 0 },
  ];

  constructor(private readonly router: Router,
              private readonly productservice: ProductServiceTs) {}
    


  ngOnInit() {
    this.productservice.getAll().subscribe({
      next: (rs) => {
        this.totalProducts = rs.length;
        this.categories = this.categories.map(cat => ({
          ...cat,
          count: rs.filter(p => p.category == cat.name).length
        }));
          this.featuredProducts = [...rs].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 6);
          this.loading = false;
        
      },
      error: (er) => console.log(er)
    });
  }

  goToCategory(name: string) {
    this.router.navigate(['/products'], { queryParams: { category: name } });
  }
}
