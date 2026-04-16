import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EnrollmentService } from '../../../core/services/enrollment.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  templateUrl: './enrollments.component.html',
  styleUrl: './enrollments.component.css'
})
export class EnrollmentsComponent implements OnInit {
  form!: FormGroup;
  successMsg = '';

  constructor(private enrollmentService: EnrollmentService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      userId: ['', [Validators.required, Validators.min(1)]],
      courseId: ['', [Validators.required, Validators.min(1)]]
    });
  }

  enroll(): void {
    if (this.form.invalid) return;
    this.enrollmentService.enroll(this.form.value).subscribe({
      next: () => {
        this.successMsg = `User ${this.form.value.userId} enrolled in course ${this.form.value.courseId} successfully!`;
        this.form.reset();
      },
      error: () => this.successMsg = 'Enrollment failed. Check IDs and try again.'
    });
  }
}
