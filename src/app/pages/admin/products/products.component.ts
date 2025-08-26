import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrl: './products.component.sass'
})
export class ProductsComponent {
  isSidePanelVisible: boolean= false;
  productObj: any={
    
  "productId": 0,
  "productSku": "",
  "productName": "",
  "productPrice": 0,
  "productShortName": "",
  "productDescription": "",
  "createdDate": new Date(),
  "deliveryTimeSpan": "",
  "categoryId": 0,
  "productImageUrl": "",
  "userId": 0

  }

  openSidePanel(){
    this.isSidePanelVisible = true;
  }

  colseSidePannel(){
    this.isSidePanelVisible = false;
  }
}
