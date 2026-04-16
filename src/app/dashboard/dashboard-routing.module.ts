import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardShellComponent } from './components/home/dashboard-shell.component';
import { DashboardHomeComponent } from './components/home/home.component';
import { UsersComponent } from './components/users/users.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { RolesComponent } from './components/roles/roles.component';
import { TestsComponent } from './components/tests/tests.component';
import { EnrollmentsComponent } from './components/enrollments/enrollments.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardShellComponent,
    children: [
      { path: '', component: DashboardHomeComponent },
      { path: 'users', component: UsersComponent },
      { path: 'departments', component: DepartmentsComponent },
      { path: 'roles', component: RolesComponent },
      { path: 'tests', component: TestsComponent },
      { path: 'enrollments', component: EnrollmentsComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
