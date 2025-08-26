import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/admin/login/login.component';
import { LayoutComponent } from './pages/admin/layout/layout.component';
import { CustomerComponent } from './pages/admin/customer/customer.component';
import { CartComponent } from './pages/admin/cart/cart.component';
import { OrderComponent } from './pages/admin/order/order.component';
import { CategoriesComponent } from './pages/admin/categories/categories.component';
import { ProductsComponent } from './pages/admin/products/products.component';
import { LandingComponent } from './website/landing/landing.component';
import { CategoryproductsComponent } from './website/categoryproducts/categoryproducts.component';
import { CustomercartComponent } from './website/customercart/customercart.component';
import { CustomerOrderComponent } from './website/customer-order/customer-order.component';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    LayoutComponent,
    CustomerComponent,
    CartComponent,
    OrderComponent,
    CategoriesComponent,
    ProductsComponent,
    LandingComponent,
    CategoryproductsComponent,
    CustomercartComponent,
    CustomerOrderComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
