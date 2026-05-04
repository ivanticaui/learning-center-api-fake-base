import { User } from '../../domain/model/user.entity';
import { UserFakeResponseDto } from '../http/user-fake-response.dto';

export class UserAssembler {
  static toEntityFromResponse(response: UserFakeResponseDto): User {
    return new User(
      response.id,
      response.email,
      response.roles,
      response.token
    );
  }
}
