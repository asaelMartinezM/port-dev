import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ListProductModel } from '../../core/model/listProduct,model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-similar-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './similar-product.component.html',
  styleUrl: './similar-product.component.css'
})
export class SimilarProductComponent implements OnInit{

  @Output() idEvent = new EventEmitter<number>();
  firstCarouselList: any[]= [];
  secondCarouselList: any[] = [];
  thirdCarouselList: any[] = [];
  listProduct: ListProductModel = new ListProductModel;;
  recommendProdList: any[] = [];

  constructor( private router: Router){}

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
    this.idEvent.emit(idProduct);
  }


}
