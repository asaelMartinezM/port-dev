import { Routes } from '@angular/router';
import { HomeComponent } from './home/home/home.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home'},
    { 
        path: 'home',
        loadChildren: () => import('./home/home.routes').then(r => r.HOME_ROUTES) 
    },
    {   path: 'l',
        loadChildren: () => import('./login/login.routes').then(r => r.LOGIN_ROUTES) 
    },
    {
        path: "admin",
        loadChildren: () => import('./admin/admin.routes').then(r => r.ADMIN_ROUTES)
    }
];
