import { Role } from '../enum/user.enum';

/** Representa o usuário do domínio com seu perfil e vínculo de autenticação. */
export class User {
  constructor(
    readonly id: string,
    readonly authUserId: string,
    readonly name: string,
    readonly email: string,
    readonly createdAt: Date,
    readonly role: Role,
    readonly deletedAt?: Date,
  ) {}
}
