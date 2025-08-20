import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../core/services/login.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  showingHeader = true;
  logged = false;

  categoryList: any = [
    { id: 1, nombre: "Ropa"},
    { id: 2, nombre: "Calzado"},
    { id: 3, nombre: "Cosmeticos"},
    { id: 4, nombre: "Articulos 3D"},
    { id: 5, nombre: "Joyeria"},
    { id: 6, nombre: "Decoración"},
  ];

  brandList:any = [
    { id: 1, nombre: "Perrin"},
    { id: 2, nombre: "TodoModa"},
    { id: 3, nombre: "Fractal"},
    { id: 4, nombre: "3D Tocino"},
    { id: 5, nombre: "Gabylonia"},
  ];

  constructor(private router: Router, private loginService: LoginService) {
    this.loginService.mostrarNav$.subscribe(e => {
      this.showingHeader = e;
      this.logged = true;
      // this.logged = true;
    });
  }

  ngOnInit(): void {
    this.logged = sessionStorage.getItem('token') != null ? true : false;
    //throw new Error('Method not implemented.');
  }

  hideHeader() {
    this.showingHeader = false;
    this.router.navigate(['/l/login']);
  }

  routerCategory( id: number): void {
    this.router.navigate(['/home/category']);
  }

  routerBrand( id: number): void {
    this.router.navigate(['/home/brand']);
  }

  singOut(){
      sessionStorage.removeItem('token');
      this.logged = false;
  }

  showAdminComponent(){
    console.log("navega al admin")
    this.router.navigate(['/admin/']);
  }

}


