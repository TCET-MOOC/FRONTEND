import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Department {
  departmentId?: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class DepartmentService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Department[]> { return this.api.get<Department[]>('departments'); }
  getById(id: number): Observable<Department> { return this.api.get<Department>(`departments/${id}`); }
  create(dept: Department): Observable<Department> { return this.api.post<Department>('departments', dept); }
  update(id: number, dept: Department): Observable<Department> { return this.api.put<Department>(`departments/${id}`, dept); }
  delete(id: number): Observable<void> { return this.api.delete<void>(`departments/${id}`); }
}
