import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardShellComponent } from './components/home/dashboard-shell.component';
import { DashboardHomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { RolesComponent } from './components/roles/roles.component';
import { TestsComponent } from './components/tests/tests.component';
import { EnrollmentsComponent } from './components/enrollments/enrollments.component';

@NgModule({
  declarations: [
    DashboardShellComponent,
    DashboardHomeComponent,
    UsersComponent,
    DepartmentsComponent,
    RolesComponent,
    TestsComponent,
    EnrollmentsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    DashboardRoutingModule
  ]
})
export class DashboardModule {}
