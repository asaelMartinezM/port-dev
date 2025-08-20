import { Component, Input, OnInit, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListProductModel } from '../../core/model/listProduct,model';
import { CommonModule } from '@angular/common';
import { RecommendedProductComponent } from '../recommended-product/recommended-product.component';
import { SimilarProductComponent } from '../similar-product/similar-product.component';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RecommendedProductComponent, SimilarProductComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {

  idProduct: number = 0;
  listProduct: ListProductModel = new ListProductModel;
  product: any;
  cantidad: number = 1;
  disablebPlusCantidad: boolean = false;
  disablebSubtractCantidad: boolean = true;
  urlImg: string = "";

  constructor( private activateRouter: ActivatedRoute){
    this.idProduct = this.activateRouter.snapshot.params['id'];
  }

  ngOnInit(): void {
      this.getProduct(this.idProduct);
      this.activateRouter.paramMap.subscribe( p => {

      })
  }

  getProduct(idProduct: number): void {
    // const index = this.listProduct.productList.findIndex( p => p.idCard === this.idProduct);
    this.product = this.listProduct.productList[idProduct];
    this.changeImg(this.product.imgProd[0].urlImg);
    window.scroll(0,0);
  }

  changeImg( img: string): void{
    this.urlImg = img;
  }

  plusCantidad(){
    this.cantidad++;
    if( this.cantidad >= 10 ){
      this.cantidad = 10;
      this.disablebPlusCantidad = true;
    } else {
      this.disablebPlusCantidad = false;
      this.disablebSubtractCantidad = false;
    }
  }

  subtractCantidad(){
    this.cantidad--;
    if( this.cantidad < 1 ){
      this.cantidad = 1;
      this.disablebSubtractCantidad = true;
    } else {
      this.disablebSubtractCantidad = false;
      this.disablebPlusCantidad = false;
    }
  }

  reciveId($event: any) {
    this.getProduct($event);
  }

}
