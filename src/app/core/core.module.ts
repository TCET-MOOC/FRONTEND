import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // 1. Change this from AppRoutingModule

import { HeaderComponent } from './components/layout/header/header.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { LandingComponent } from './components/layout/landing/landing.component';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    LandingComponent
  ],
  imports: [
    CommonModule,
    RouterModule // 2. Add RouterModule here so your header/footer can use links!
  ],
  exports: [
    // 3. This is perfect! This tells Angular that AppModule is allowed to use these tags.
    HeaderComponent,
    FooterComponent,
    LandingComponent
  ]
})
export class CoreModule { }