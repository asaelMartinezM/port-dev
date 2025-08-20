import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor() { }
  
  mostrarNav : any;
  mostrarNav$ = new Subject<any>();

  setMostrar(valor: any){
    this.mostrarNav = valor;
    this.mostrarNav$.next(valor);
  }

  getMostrar()
  {
    return this.mostrarNav;
  }
}
