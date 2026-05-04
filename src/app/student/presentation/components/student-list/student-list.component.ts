import {Component, inject, signal} from '@angular/core';
import {StudentService} from "../../../application/services/student.service";
import {Student} from "../../../domain/model/student.entity";
import {MatInputModule} from "@angular/material/input";
import {FormsModule} from "@angular/forms";
import {MatButtonModule} from "@angular/material/button";
import {MatFormFieldModule} from "@angular/material/form-field";

@Component({
  selector: 'app-student-list',
  imports: [
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css',
})
export class StudentListComponent {

  private service = inject(StudentService);

  students = this.service.students;
  loading = this.service.loading;

  name = signal('');
  email = signal('');

  editing: Student | null = null;

  constructor() {
    this.service.load();
  }

  save(): void {
    if (this.editing) {
      this.editing.update(this.name(), this.email());
      this.service.update(this.editing);
      this.editing = null;
    } else {
      this.service.add(this.name(), this.email());
    }

    this.name.set('');
    this.email.set('');
  }

  edit(s: Student): void {
    this.editing = s;
    this.name.set(s.name);
    this.email.set(s.email);
  }

  delete(id: number): void {
    this.service.delete(id);
  }
}
