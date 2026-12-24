import { AUTH_PROVIDER } from '@/users/domain/interface/authProvider';
import type { IAuthProvider, SignInInput } from '@/users/domain/interface/authProvider';
import { Inject, Injectable } from '@nestjs/common';
import { FailedSignIn } from '../Error/failed-signIn';

/** Autentica o usuário e devolve a sessão criada pelo provedor de autenticação. */
@Injectable()
export class SignInService {
  constructor(
    @Inject(AUTH_PROVIDER)
    private readonly authProvider: IAuthProvider,
  ) {}

  /** Tenta autenticar as credenciais e converte qualquer falha em erro de login. */
  async signin(data: SignInInput) {
    try {
      const session = await this.authProvider.signIn(data);
      return session;
    } catch {
      throw new FailedSignIn();
    }
  }
}
