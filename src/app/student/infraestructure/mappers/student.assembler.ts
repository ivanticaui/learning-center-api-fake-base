import {Student} from "../../domain/model/student.entity";

export class StudentAssembler {
    static toEntity(data: any): Student {
        return new Student(data.id, data.name, data.email);
    }
}
``