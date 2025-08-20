import { Component, OnInit } from '@angular/core';
import { CardModel } from '../../core/model/card.model';
import { CommonModule } from '@angular/common';
import { RecommendedProductComponent } from '../recommended-product/recommended-product.component';
import { Router } from '@angular/router';
import { ListProductModel } from '../../core/model/listProduct,model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,
    RecommendedProductComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  listProduct: ListProductModel = new ListProductModel;
  listCards: any[] = [];

  constructor( private router: Router ){}
  
  ngOnInit(): void {
    this.listCards = this.listProduct.productList;
  }

  routerProduct(idProduct: number): void {
    this.router.navigate(['/home/product', { id: idProduct}]);
  }


  
}
