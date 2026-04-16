import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TestService, Test } from '../../../core/services/test.service';

@Component({
  selector: 'app-tests',
  standalone: false,
  templateUrl: './tests.component.html',
  styleUrl: './tests.component.css'
})
export class TestsComponent implements OnInit {
  tests: Test[] = [];
  showModal = false;
  isEditing = false;
  editingId: number | null = null;
  form!: FormGroup;

  constructor(private testService: TestService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loadTests();
    this.form = this.fb.group({
      title: ['', Validators.required],
      durationMinutes: [30, [Validators.required, Validators.min(1)]],
      securityPolicy: ['']
    });
  }

  loadTests(): void { this.testService.getAll().subscribe(t => this.tests = t); }

  openAdd(): void { this.isEditing = false; this.editingId = null; this.form.reset({ durationMinutes: 30 }); this.showModal = true; }

  openEdit(test: Test): void {
    this.isEditing = true; this.editingId = test.testId!;
    this.form.patchValue(test); this.showModal = true;
  }

  save(): void {
    if (this.form.invalid) return;
    if (this.isEditing) {
      this.testService.update(this.editingId!, this.form.value).subscribe(() => { this.loadTests(); this.showModal = false; });
    } else {
      this.testService.create(this.form.value).subscribe(() => { this.loadTests(); this.showModal = false; });
    }
  }

  delete(id: number): void {
    if (confirm('Delete this test?')) this.testService.delete(id).subscribe(() => this.loadTests());
  }
}
