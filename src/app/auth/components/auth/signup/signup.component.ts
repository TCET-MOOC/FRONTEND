import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../../../core/services/user.service';
import { DepartmentService, Department } from '../../../../core/services/department.service';

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  departments: Department[] = [];
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService,
    private deptService: DepartmentService
  ) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      departmentId: ['']
    });
    this.deptService.getAll().subscribe(d => this.departments = d);
  }

  onSubmit(): void {
    if (this.signupForm.invalid) { this.signupForm.markAllAsTouched(); return; }
    const { fullName, email, departmentId } = this.signupForm.value;
    const payload: any = { fullName, email };
    if (departmentId) payload.department = { departmentId: +departmentId, name: '' };
    this.userService.create(payload).subscribe({
      next: () => this.router.navigate(['/auth/login']),
      error: () => this.errorMsg = 'Registration failed. Email may already exist.'
    });
  }
}
