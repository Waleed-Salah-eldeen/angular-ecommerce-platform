import { Routes } from '@angular/router';
import { Home } from '../../Features/home/home';

export  const  WEBSITE_ROUTES: Routes = [
    
    {
        path: "", redirectTo: "home", pathMatch: 'full',
    },
    {
       path: "home", component: Home, title: "home" 
    },
    {
        path: "about",
        loadComponent: () => import("../../Features/about/about"),
        title: "about"
    },
    {
        path: "products",
        loadComponent: () => import("../../Features/product-list/product-list").then(c => c.ProductList),
        loadChildren: () => import("../../Features/product-list/products-routes").then(c => c.PRODUCTS_ROUTES)
    },
    {
        path: "categories",
        loadComponent: () => import('../../Features/product-categories/product-categories'),
        title: "Categories"
    }
]

export default WEBSITE_ROUTES
