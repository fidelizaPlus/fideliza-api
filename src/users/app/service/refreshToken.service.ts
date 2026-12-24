import { AUTH_PROVIDER } from '@/users/domain/interface/authProvider';
import type { IAuthProvider } from '@/users/domain/interface/authProvider';
import { Inject, Injectable } from '@nestjs/common';

/** Renova a sessão do usuário a partir de um refresh token. */
@Injectable()
export class RefreshTokenService {
  constructor(
    @Inject(AUTH_PROVIDER)
    private readonly authProvider: IAuthProvider,
  ) {}

  /** Solicita ao provedor uma nova sessão usando o refresh token informado. */
  async refreshToken(refreshSession: string) {
    const session = await this.authProvider.refreshToken(refreshSession);

    return session;
  }
}
