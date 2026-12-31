import { ForbiddenException } from '@nestjs/common';

export class NotOwnerOfEstablishment extends ForbiddenException {
  constructor() {
    super('You are not the owner of this establishment');
  }
}
