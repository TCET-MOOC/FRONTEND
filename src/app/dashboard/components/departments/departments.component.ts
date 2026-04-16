import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DepartmentService, Department } from '../../../core/services/department.service';

@Component({
  selector: 'app-departments',
  standalone: false,
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent implements OnInit {
  departments: Department[] = [];
  showModal = false;
  isEditing = false;
  editingId: number | null = null;
  form!: FormGroup;

  constructor(private deptService: DepartmentService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadDepts();
    this.form = this.fb.group({ name: ['', Validators.required] });
  }

  loadDepts(): void { this.deptService.getAll().subscribe(d => this.departments = d); }

  openAdd(): void {
    this.isEditing = false; this.editingId = null;
    this.form.reset(); this.showModal = true;
  }

  openEdit(dept: Department): void {
    this.isEditing = true; this.editingId = dept.departmentId!;
    this.form.patchValue({ name: dept.name }); this.showModal = true;
  }

  save(): void {
    if (this.form.invalid) return;
    if (this.isEditing) {
      this.deptService.update(this.editingId!, this.form.value).subscribe(() => { this.loadDepts(); this.showModal = false; });
    } else {
      this.deptService.create(this.form.value).subscribe(() => { this.loadDepts(); this.showModal = false; });
    }
  }

  delete(id: number): void {
    if (confirm('Delete this department?')) this.deptService.delete(id).subscribe(() => this.loadDepts());
  }
}
