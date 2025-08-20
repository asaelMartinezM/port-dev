import { Routes } from "@angular/router";
import { AdminComponent } from "./admin/admin.component";
import { ProfileComponent } from "./profile/profile.component";
import { ShoppingComponent } from "./shopping/shopping.component";
import { ShoppingCartComponent } from "./shopping-cart/shopping-cart.component";

export const ADMIN_ROUTES: Routes = [
    { path: '', component: AdminComponent },
    { path: 'profile', component: ProfileComponent},
    { path: 'shopping', component: ShoppingComponent},
    { path: 'shopping-cart', component: ShoppingCartComponent}
];
