import { NotFoundException } from '@nestjs/common';

/** Erro lançado quando o estabelecimento não é encontrado. */
export class EstablishmentNotFound extends NotFoundException {
  constructor() {
    super('Establishment not found');
  }
}
