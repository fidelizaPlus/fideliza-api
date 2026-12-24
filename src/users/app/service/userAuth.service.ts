import { Inject, Injectable } from '@nestjs/common';
import { registerUserSchema } from '../validation/create-user.schema';
import type { RegisterUserInput } from '../validation/create-user.schema';
import { Role } from '@/users/domain/enum/user.enum';
import { InformEmail } from '@/users/app/Error/email-inform';
import { InformPassword } from '@/users/app/Error/password-inform';
import { InvalidPassword } from '@/users/app/Error/invalid-password';
import { InvalidPasswordLength } from '@/users/app/Error/invalid-password-length';
import { InvalidEmail } from '@/users/app/Error/invalid-email';
import { UserService } from './users.service';
import { AUTH_PROVIDER } from '@/users/domain/interface/authProvider';
import type { IAuthProvider } from '@/users/domain/interface/authProvider';

/** Coordena o registro de usuários sincronizando Supabase Auth e PostgreSQL. */
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,

    @Inject(AUTH_PROVIDER)
    private readonly authProvider: IAuthProvider,
  ) {}

  /** Registra um novo usuário com o perfil de cliente. */
  async registerClient(data: RegisterUserInput) {
    return this.register(data, Role.CLIENT);
  }

  /** Registra um novo usuário com o perfil de gestor. */
  async registerManager(data: RegisterUserInput) {
    return this.register(data, Role.MANAGER);
  }

  /** Registra o usuário no Supabase e no PostgreSQL. */
  async register(data: RegisterUserInput, role: Role) {
    if (data.email.trim() === '') throw new InformEmail();
    if (!data.email.includes('@')) throw new InvalidEmail();
    if (data.password.trim() === '') throw new InformPassword();
    if (data.password !== data.passwordConfirmation) throw new InvalidPassword();
    if (data.password.length < 9) throw new InvalidPasswordLength();

    const validationData = registerUserSchema.parse(data);
    const { name, email, password } = validationData;

    // verifying email
    await this.userService.ensureEmailAvailable(email);

    // create auth on supabase
    const authData = await this.authProvider.createAuthUser({ name, email, password, role });

    // 2. Agora temos o authUserId
    const createUserData = {
      name,
      email,
      authUserId: authData.id,
    };

    try {
      const user =
        role === Role.CLIENT
          ? await this.userService.createClient(createUserData)
          : await this.userService.createManager(createUserData);

      return { user };
    } catch (error) {
      await this.authProvider.deleteAuthUser(authData.id);
      throw error;
    }
  }
}
