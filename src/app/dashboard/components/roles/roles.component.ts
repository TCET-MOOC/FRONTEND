import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoleService, Role } from '../../../core/services/role.service';

@Component({
  selector: 'app-roles',
  standalone: false,
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent implements OnInit {
  roles: Role[] = [];
  showModal = false;
  isEditing = false;
  editingId: number | null = null;
  form!: FormGroup;

  constructor(private roleService: RoleService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadRoles();
    this.form = this.fb.group({ name: ['', Validators.required] });
  }

  loadRoles(): void { this.roleService.getAll().subscribe(r => this.roles = r); }

  openAdd(): void { this.isEditing = false; this.editingId = null; this.form.reset(); this.showModal = true; }

  openEdit(role: Role): void {
    this.isEditing = true; this.editingId = role.roleId!;
    this.form.patchValue({ name: role.name }); this.showModal = true;
  }

  save(): void {
    if (this.form.invalid) return;
    if (this.isEditing) {
      this.roleService.update(this.editingId!, this.form.value).subscribe(() => { this.loadRoles(); this.showModal = false; });
    } else {
      this.roleService.create(this.form.value).subscribe(() => { this.loadRoles(); this.showModal = false; });
    }
  }

  delete(id: number): void {
    if (confirm('Delete this role?')) this.roleService.delete(id).subscribe(() => this.loadRoles());
  }
}
