import { ForbiddenException } from '@nestjs/common';

/** Erro lançado quando um usuário sem perfil de gestor tenta executar ação restrita a gestores. */
export class NotManager extends ForbiddenException {
  constructor() {
    super('You are not a manager');
  }
}
