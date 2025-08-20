import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ListProductModel } from '../../core/model/listProduct,model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recommended-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recommended-product.component.html',
  styleUrl: './recommended-product.component.css'
})
export class RecommendedProductComponent implements OnInit{

  firstCarouselList: any[]= [];
  secondCarouselList: any[] = [];
  thirdCarouselList: any[] = [];
  listProduct: ListProductModel = new ListProductModel;;
  recommendProdList: any[] = [];

  constructor( private router: Router ){}

  ngOnInit(): void {
    this.recommendProdList = this.listProduct.productList;
    this.buidCarouselProduct();
  }

  buidCarouselProduct(): void{
    for( let i = 0; i < this.recommendProdList.length; i++){
      if( i < 5 ){
        this.firstCarouselList.push(this.recommendProdList[i]);
      } else if( i >= 5 && i < 10){
        this.secondCarouselList.push(this.recommendProdList[i]);
      } else {
        this.thirdCarouselList.push(this.recommendProdList[i]);
      }
    }    
  }

  routerProduct(idProduct: number): void {
    this.router.navigate(['/home/product', { id: idProduct}]);
  }

}
