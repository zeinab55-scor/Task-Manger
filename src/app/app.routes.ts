import { Routes } from '@angular/router';
import { Home } from '../component/home/home';
import { MyTasks } from '../component/my-tasks/my-tasks';
import { SignUp } from '../component/sign-up/sign-up';
 
 

export const routes: Routes = [
 { path: '', redirectTo: 'home', pathMatch: 'full' },
 {path:'sign-up',component:SignUp},
    {path:'home',component:Home},
     {path:'my-tasks/id',component:MyTasks},
      
{ path: '**', redirectTo: 'home' } 
];
