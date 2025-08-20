import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { SinginComponent } from "./singin/singin.component";

export const LOGIN_ROUTES: Routes = [
    {path: 'login', component: LoginComponent},
    {path: 'singin', component: SinginComponent}
];