import { ConflictException } from '@nestjs/common';

export class SameCnpjEstablishment extends ConflictException {
  constructor() {
    super('There is another establishment with the same cnpj!');
  }
}
