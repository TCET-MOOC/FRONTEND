import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../core/services/user.service';
import { DepartmentService } from '../../../core/services/department.service';
import { RoleService } from '../../../core/services/role.service';
import { TestService } from '../../../core/services/test.service';

@Component({
  selector: 'app-dashboard-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class DashboardHomeComponent implements OnInit {
  stats = { users: 0, departments: 0, roles: 0, tests: 0 };

  constructor(
    private userService: UserService,
    private deptService: DepartmentService,
    private roleService: RoleService,
    private testService: TestService
  ) {}

  ngOnInit(): void {
    this.userService.getAll().subscribe(d => this.stats.users = d.length);
    this.deptService.getAll().subscribe(d => this.stats.departments = d.length);
    this.roleService.getAll().subscribe(d => this.stats.roles = d.length);
    this.testService.getAll().subscribe(d => this.stats.tests = d.length);
  }
}
