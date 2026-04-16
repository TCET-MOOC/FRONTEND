import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService, UserAccount } from '../../../core/services/user.service';
import { DepartmentService, Department } from '../../../core/services/department.service';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  users: UserAccount[] = [];
  departments: Department[] = [];
  showModal = false;
  isEditing = false;
  editingId: number | null = null;
  form!: FormGroup;

  constructor(private userService: UserService, private deptService: DepartmentService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadUsers();
    this.deptService.getAll().subscribe(d => this.departments = d);
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      departmentId: ['']
    });
  }

  loadUsers(): void {
    this.userService.getAll().subscribe(u => this.users = u);
  }

  openAdd(): void {
    this.isEditing = false;
    this.editingId = null;
    this.form.reset();
    this.showModal = true;
  }

  openEdit(user: UserAccount): void {
    this.isEditing = true;
    this.editingId = user.userId!;
    this.form.patchValue({
      fullName: user.fullName,
      email: user.email,
      departmentId: user.department?.departmentId ?? ''
    });
    this.showModal = true;
  }

  save(): void {
    if (this.form.invalid) return;
    const deptId = this.form.value.departmentId;
    const payload: UserAccount = {
      fullName: this.form.value.fullName,
      email: this.form.value.email,
      ...(deptId ? { department: { departmentId: +deptId, name: '' } } : {})
    };
    if (this.isEditing) {
      this.userService.update(this.editingId!, payload).subscribe(() => { this.loadUsers(); this.showModal = false; });
    } else {
      this.userService.create(payload).subscribe(() => { this.loadUsers(); this.showModal = false; });
    }
  }

  delete(id: number): void {
    if (confirm('Delete this user?')) {
      this.userService.delete(id).subscribe(() => this.loadUsers());
    }
  }
}
