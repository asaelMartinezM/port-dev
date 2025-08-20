import { Routes } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { CategoryComponent } from "./category/category.component";
import { BrandComponent } from "./brand/brand.component";
import { ProductComponent } from "./product/product.component";

export const HOME_ROUTES: Routes = [
    { path: '', component: HomeComponent },
    { path: 'category', component: CategoryComponent},
    { path: 'brand', component: BrandComponent},
    { path: 'product', component: ProductComponent}
];