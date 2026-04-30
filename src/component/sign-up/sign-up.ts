import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-sign-up',
  imports: [FormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css'
})
export class SignUp {
name:string='';
email:string='';
password:any='';
isloggin:boolean=false;
currentuser:any=null;
constructor(private router:Router){}
ngOnInit():void{
const user=localStorage.getItem('user');
if(user){
  this.isloggin=true;
  this.currentuser=JSON.parse(user)
}
}
loginandcheck(){
  if(this.name && this.email && this.password){
    localStorage.setItem('user',JSON.stringify({
name:this.name,
email:this.email,
password:this.password

   } ));
this.currentuser = { name: this.name, email: this.email };

this.isloggin=true;

alert(`Hello ${this.name}  👋`);
this.router.navigate(['/home']);

  }else{
    alert('Please enter complete information ❌')
  }

   this.router.navigate(['/home']).then(() => {
    window.location.reload();  
  });
}
logout(){
  localStorage.removeItem('user');
  this.isloggin=false;
  this.currentuser=null;
  alert('You are logged out❌');
   this.router.navigate(['/home']).then(() => {
    window.location.reload(); 
  });

 
}

}
