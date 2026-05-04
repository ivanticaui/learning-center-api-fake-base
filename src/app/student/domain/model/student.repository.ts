import {Observable} from "rxjs";
import {Student} from "./student.entity";

export abstract class StudentRepository {
    abstract findAll(): Observable<Student[]>;
    abstract create(student: Student): Observable<Student>;
    abstract update(student: Student): Observable<Student>;
    abstract delete(id: number): Observable<void>;
}
