import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.sass']
})
export class LoginComponent {
  loginObj:any ={
    userName:'',
    password:''
  }
  constructor(private router: Router){

  }

  onLogin(){
    if(this.loginObj.userName=="admin"&& this.loginObj.password=="5566"){
          this.router.navigateByUrl('/products');
    }else{
      alert('incorrect username or password')
    }
  }
}
