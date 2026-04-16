import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Role {
  roleId?: number;
  name: string;
}

@Injectable({ providedIn: 'root' })
export class RoleService {
  constructor(private api: ApiService) {}

  getAll(): Observable<Role[]> { return this.api.get<Role[]>('roles'); }
  create(role: Role): Observable<Role> { return this.api.post<Role>('roles', role); }
  update(id: number, role: Role): Observable<Role> { return this.api.put<Role>(`roles/${id}`, role); }
  delete(id: number): Observable<void> { return this.api.delete<void>(`roles/${id}`); }
}
