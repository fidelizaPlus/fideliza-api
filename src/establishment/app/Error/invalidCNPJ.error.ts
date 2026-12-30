import { BadRequestException } from '@nestjs/common';

export class InvalidCNPJ extends BadRequestException {
  constructor() {
    super('Invalid CNPJ');
  }
}
