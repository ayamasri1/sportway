import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./features/home/home').then((m)=> m.Home)
    },
    {
        path: 'shop',
        loadComponent: () => import('./features/shop/shop').then((m)=> m.Shop)
    },
    {
        path: 'category/:slug',
        loadComponent: () => import('./features/shop/shop').then((m)=> m.Shop)
    },
    {
        path: 'category/:slug/subcategory/:slug',
        loadComponent: () => import('./features/shop/shop').then((m)=> m.Shop)
    },
    {
        path: 'product/:slug',
        loadComponent: () => import('./features/product-detail/product-detail').then((m)=> m.ProductDetail) 
    },
    {
        path: 'cart',
        loadComponent: () => import('./features/cart/cart').then((m)=> m.Cart)
    },
    {
        path: 'checkout',
        loadComponent: () => import('./features/checkout/checkout').then((m)=> m.Checkout)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
