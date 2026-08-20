import { Injectable, signal, WritableSignal } from '@angular/core';
import { IProduct } from '../../Shared/Models/IProduct';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductServiceTs {

  constructor(private readonly httpClient: HttpClient) { }

  getAll(): Observable<IProduct[]>{
    return this.httpClient.get<IProduct[]>('https://fakestoreapi.com/products')
  }

  getById(id: number): Observable<IProduct>{
    return this.httpClient.get<IProduct>(`https://fakestoreapi.com/products/${id}`)
  }



}
