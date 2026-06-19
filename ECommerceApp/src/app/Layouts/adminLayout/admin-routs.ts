import { Routes } from "@angular/router";

export const ADMIN_ROUTES: Routes = [
    {
                    path: "",
                    redirectTo: "home",
                    pathMatch: 'full'
                },
                {
                    path: "home",
                    loadComponent: () => import("../../Features/dashboard-home/dashboard-home").then(c => c.DashboardHome),
                    title: "Home dashboard"
                },
                {
                    path: "products",
                    loadComponent: () => import("../../Features/dashboard-product-list/dashboard-product-list").then(c => c.DashboardProductList),
                    title: "Product dashboard"
                }
]