export class Student {
    constructor(
        public readonly id: number,
        public name: string,
        public email: string
    ) {}

    update(name: string, email: string): void {
        this.name = name;
        this.email = email;
    }

}
