export class User {
  constructor(
    public readonly id: number,
    public readonly email: string,
    private readonly roles: string[],
    private readonly token: string
  ) {}

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  getToken(): string {
    return this.token;
  }

  getRoles(): string[] {
    return [...this.roles];
  }
}
