import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getMePlaceholder() {
    return { message: 'Users module scaffolded — implement getMe with JWT principal' };
  }
}
