import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductService } from '../../../services/product/product.service';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.sass']
})
export class CategoriesComponent implements OnInit {

  products$!: Observable<any>;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getAllCategory();
  }

  getAllCategory() {
    this.products$ = this.productService.getCategory().pipe(
      map((res: any) => res.data || []) // extract data array from response
    );
  }
}
