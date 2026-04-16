import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Enrollment {
  enrollmentId?: number;
  userId: number;
  courseId: number;
  enrolledAt?: string;
}

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  constructor(private api: ApiService) {}

  enroll(enrollment: Enrollment): Observable<Enrollment> { return this.api.post<Enrollment>('enrollments', enrollment); }
}
