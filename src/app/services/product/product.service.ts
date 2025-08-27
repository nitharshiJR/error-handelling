import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Constant } from '../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  // Fetch all categories
  getCategory() {
    return this.http.get(`${Constant.API_END_POINT}${Constant.METHODS.GET_ALL_CATEGORY}`);
  }

  // Fetch all products
  getProducts() {
    return this.http.get(`${Constant.API_END_POINT}${Constant.METHODS.GET_ALL_PRODUCT}`);
  }

  // Save a new product
  saveProduct(obj: any) {
    return this.http.post(`${Constant.API_END_POINT}${Constant.METHODS.CREATE_PRODUCT}`, obj);
  }

  updateProduct(obj: any) {
    return this.http.post(`${Constant.API_END_POINT}${Constant.METHODS.Update_PRODUCT}`, obj);
  }
}
