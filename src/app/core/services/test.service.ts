import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Test {
  testId?: number;
  title: string;
  durationMinutes: number;
  securityPolicy?: string;
}

@Injectable({ providedIn: 'root' })
export class TestService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Test[]> { return this.api.get<Test[]>('tests'); }
  getById(id: number): Observable<Test> { return this.api.get<Test>(`tests/${id}`); }
  create(test: Test): Observable<Test> { return this.api.post<Test>('tests', test); }
  update(id: number, test: Test): Observable<Test> { return this.api.put<Test>(`tests/${id}`, test); }
  delete(id: number): Observable<void> { return this.api.delete<void>(`tests/${id}`); }
}
