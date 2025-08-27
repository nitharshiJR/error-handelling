import { Component } from '@angular/core';
import { ProductService } from '../../../services/product/product.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.sass']
})
export class ProductsComponent {
  isSidePanelVisible: boolean = false;
  isEditMode: boolean = false; // track if editing or creating
  productObj: any = {
    productId: 0,
    productSku: '',
    productName: '',
    productPrice: 0,
    productShortName: '',
    productDescription: '',
    createdDate: new Date(),
    deliveryTimeSpan: '',
    categoryId: 0,
    productImageUrl: '',
    userId: 0
  };

  categoryList: any[] = [];
  productsList: any[] = [];

  constructor(private productSrv: ProductService) {}

  ngOnInit(): void {
    this.getProducts();
    this.getAllCategory();
  }

  getAllCategory() {
    this.productSrv.getCategory().subscribe({
      next: (res: any) => this.categoryList = res.data || [],
      error: (err) => {
        console.error('Failed to fetch categories', err);
        this.categoryList = [];
      }
    });
  }

  getProducts() {
    this.productSrv.getProducts().subscribe({
      next: (res: any) => this.productsList = res.data || [],
      error: (err) => {
        console.error('Failed to fetch products', err);
        this.productsList = [];
      }
    });
  }

  openSidePanel() {
    this.isSidePanelVisible = true;
  }

  closeSidePanel() {
    this.isSidePanelVisible = false;
    this.resetForm();
  }

  resetForm() {
    this.productObj = {
      productId: 0,
      productSku: '',
      productName: '',
      productPrice: 0,
      productShortName: '',
      productDescription: '',
      createdDate: new Date(),
      deliveryTimeSpan: '',
      categoryId: 0,
      productImageUrl: '',
      userId: 0
    };
    this.isEditMode = false;
  }

onSave() {
  if (this.isEditMode) {
    const index = this.productsList.findIndex(p => p.productId === this.productObj.productId);
    if (index !== -1) {
      this.productsList[index] = { ...this.productObj };
      alert('Product updated (frontend only)');
    }
    this.closeSidePanel();
  } else {
    this.productSrv.saveProduct(this.productObj).subscribe({
      next: (res: any) => {
        if (res.result) {
          alert('Product created');
          this.getProducts();
          this.closeSidePanel();
        } else {
          alert(res.message);
        }
      },
      error: (err) => console.error(err)
    });
  }
}


  onEdit(item: any) {
    this.productObj = { ...item };
    this.isEditMode = true;
    this.openSidePanel();
  }

  onDelete(item: any) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productsList = this.productsList.filter(p => p.productId !== item.productId);
      alert('Product deleted (frontend only)');
    }
  }

  
}
