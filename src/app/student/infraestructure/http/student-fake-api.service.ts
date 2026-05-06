import { Injectable } from '@angular/core';
import {StudentRepository} from "../../domain/model/student.repository";
import {Student} from "../../domain/model/student.entity";
import {HttpClient} from "@angular/common/http";
import {map, Observable, of} from "rxjs";
import {StudentAssembler} from "../mappers/student.assembler";
import {environment} from "../../../../environments/environment";

@Injectable({
  providedIn: 'root',
})
export class StudentFakeApiService extends  StudentRepository{

  private readonly studentsUrl = environment.apiBasePath;
  private url = `${this.studentsUrl}/students.json`;
  //private url = `assets/data/students.json`;

  private students: Student[] = [];

  constructor(private http: HttpClient) {
    super();
  }

  findAll(): Observable<Student[]> {
    if (this.students.length > 0) {
      return of(this.students);
    }

    return this.http.get<any[]>(this.url).pipe(
        map(data => {
          this.students = data.map(s => StudentAssembler.toEntity(s));
          return this.students;
        })
    );
  }

  create(student: Student): Observable<Student> {
    const newStudent = new Student(
        Date.now(),
        student.name,
        student.email
    );

    return of(newStudent);
  }

  update(student: Student): Observable<Student> {
    const index = this.students.findIndex(s => s.id === student.id);
    this.students[index] = student;
    return of(student);
  }

  delete(id: number): Observable<void> {
    this.students = this.students.filter(student => student.id !== id);
    return of(void 0);
  }
}
