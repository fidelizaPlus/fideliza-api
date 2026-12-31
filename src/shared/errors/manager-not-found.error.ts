import { NotFoundException } from '@nestjs/common';

/** Erro lançado quando o gestor informado não é encontrado. */
export class ManagerNotFound extends NotFoundException {
  constructor() {
    super('Manager not found');
  }
}
