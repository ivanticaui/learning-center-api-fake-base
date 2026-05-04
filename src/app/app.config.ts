import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { AuthenticationRepository } from './iam/domain/ports/authentication.repository';
import { AuthenticationFakeApiService } from './iam/infrastructure/http/authentication-fake-api.service';
import {StudentRepository} from "./student/domain/model/student.repository";
import {StudentFakeApiService} from "./student/infraestructure/http/student-fake-api.service";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),

    {
      provide: AuthenticationRepository,
      useClass: AuthenticationFakeApiService
    },
    {
      provide: StudentRepository,
      useClass: StudentFakeApiService
    }
  ]
};
