import { Routes } from "@angular/router";
import { ProductList } from "./product-list";

export const PRODUCTS_ROUTES : Routes = [

    {
        path: "",
        component: ProductList,
        title: "Products",
    },
    {
        path: ":id",
        loadComponent: () => import("../../Features/product-details/product-details").then(c => c.ProductDetails),
        title: "Product details"
    }
]
