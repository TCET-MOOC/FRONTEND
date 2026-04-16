import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface UserAccount {
  userId?: number;
  fullName: string;
  email: string;
  department?: { departmentId: number; name: string };
}

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private api: ApiService) {}

  getAll(): Observable<UserAccount[]> { return this.api.get<UserAccount[]>('users'); }
  getById(id: number): Observable<UserAccount> { return this.api.get<UserAccount>(`users/${id}`); }
  create(user: UserAccount): Observable<UserAccount> { return this.api.post<UserAccount>('users', user); }
  update(id: number, user: UserAccount): Observable<UserAccount> { return this.api.put<UserAccount>(`users/${id}`, user); }
  delete(id: number): Observable<void> { return this.api.delete<void>(`users/${id}`); }
}
