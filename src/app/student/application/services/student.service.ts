import {Injectable, signal} from "@angular/core";
import {Student} from "../../domain/model/student.entity";
import {StudentRepository} from "../../domain/model/student.repository";

@Injectable({
    providedIn: 'root'
})
export class StudentService {
    students = signal<Student[]>([]);
    loading = signal(false);

    constructor(private repo: StudentRepository) {}

    load(): void {
        this.loading.set(true);

        this.repo.findAll().subscribe({
            next: data => {
                this.students.set(data);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
            }
        });
    }

    add(name: string, email: string): void {
        this.repo.create(new Student(0, name, email)).subscribe(student => {
            this.students.update(list => [...list, student]);
        });
    }

    update(student: Student): void {
        this.repo.update(student).subscribe(updated => {
            this.students.update(list =>
                list.map(s => s.id === updated.id ? updated : s)
            );
        });
    }

    delete(id: number): void {
        this.repo.delete(id).subscribe(() => {
            this.students.update(list =>
                list.filter(student => student.id !== id)
            );
        });
    }
}
