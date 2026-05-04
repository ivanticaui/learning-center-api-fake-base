import { Observable } from 'rxjs';
import { User } from '../model/user.entity';

export abstract class AuthenticationRepository {
  abstract login(email: string, password: string): Observable<User>;
}
