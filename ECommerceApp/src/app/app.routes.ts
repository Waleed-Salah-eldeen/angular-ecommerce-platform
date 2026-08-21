import { Routes } from '@angular/router';
import { Layout } from './Layouts/websiteLayout/layout/layout';
import { NotFound } from './Features/not-found/not-found';
import { AdminLayout } from './Layouts/adminLayout/admin-layout/admin-layout';
import { Register } from './Features/Auth/register/register';
import { Login } from './Features/Auth/login/login';
import { visitorGuard } from './Core/guards/visitor-guard';

export const routes: Routes = [
    {
        path: "",
        component: Layout,
        loadChildren: () => import("./Layouts/websiteLayout/website-routes")
            
    }, 
    {
        path: "admin",
        component: AdminLayout,
        loadChildren: () => import("./Layouts/adminLayout/admin-routs").then(c => c.ADMIN_ROUTES)
    },
    
    { path: "register", component: Register, title: "Register" },
    { path: "login", component: Login, title: "Login", canActivate:[visitorGuard] },
    { path: "**", component: NotFound, title: "404 Not found", canActivate:[visitorGuard]}
    
];
