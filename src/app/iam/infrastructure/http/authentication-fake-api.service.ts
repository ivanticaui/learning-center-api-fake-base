import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { AuthenticationRepository } from '../../domain/ports/authentication.repository';
import { User } from '../../domain/model/user.entity';
import { UserFakeResponseDto } from './user-fake-response.dto';
import { UserAssembler } from '../mappers/user.assembler';
import {environment} from "../../../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class AuthenticationFakeApiService extends AuthenticationRepository {
    private readonly studentsUrl = environment.apiBasePath;
  //private readonly usersUrl = 'assets/data/users.json';
   private usersUrl = `${this.studentsUrl}/users.json`;
  constructor(private http: HttpClient) {
    super();
  }

  override login(email: string, password: string): Observable<User> {
    return this.http.get<UserFakeResponseDto[]>(this.usersUrl).pipe(
      map(users => {
        const userFound = users.find(
          user => user.email === email && user.password === password
        );

        if (!userFound) {
          throw new Error('Invalid credentials');
        }

        return UserAssembler.toEntityFromResponse(userFound);
      })
    );
  }
}
