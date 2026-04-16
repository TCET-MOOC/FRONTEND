import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
// 1. Ensure this is SignupComponent, NOT RegisterComponent
import { SignupComponent } from './components/auth/signup/signup.component'; 

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  // 2. Ensure the component here is SignupComponent
  { path: 'signup', component: SignupComponent }, 
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }