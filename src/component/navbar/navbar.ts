import { Component,OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
isdarkmode:boolean=false;
 isLoggedIn: boolean = false;
  currentUser: any = null;
constructor(private router:Router){}
ngOnInit() {
  const theamcolor=localStorage.getItem('theme');
  if(theamcolor==='dark'){
    this.isdarkmode=true;
    document.body.classList.add('dark-mode');
  }

const user=localStorage.getItem('user');
if(user){
  this.isLoggedIn=true;
this.currentUser=JSON.parse(user);
}
}
toggel(){
  this.isdarkmode =! this.isdarkmode;
  document.body.classList.toggle('dark-mode',this.isdarkmode);
  localStorage.setItem('theme',this.isdarkmode ? 'dark' :'light');
}
 gotobage() {
    this.router.navigate(['/sign-up']);  
  }
logout(){
  localStorage.removeItem('user');
  this.isLoggedIn=false;
  this.currentUser=null;
   this.router.navigate(['/home']);
}
}
