import { Role } from '@/users/domain/enum/user.enum';
import type { User } from '@/users/domain/entity/user.entity';
import type { CreateUserInput } from '@/users/domain/interface/createUserInput.interface';
import { USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import type { IUserRepository } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { UserAlreadyExist } from '@/users/app/Error/user-already-exist';

@Injectable()
export class UserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async createManager(data: CreateUserInput): Promise<User> {
    return this.createUser(data, Role.MANAGER);
  }

  async createClient(data: CreateUserInput): Promise<User> {
    return this.createUser(data, Role.CLIENT);
  }

  // verify email
  async ensureEmailAvailable(email: string): Promise<void> {
    const mail = await this.userRepository.findUserByEmail(email);

    if (mail) {
      throw new UserAlreadyExist();
    }
  }

  // save in db
  async createUser(data: CreateUserInput, role: Role): Promise<User> {
    await this.ensureEmailAvailable(data.email);

    return this.userRepository.createUser({
      ...data,
      role,
    });
  }
}
