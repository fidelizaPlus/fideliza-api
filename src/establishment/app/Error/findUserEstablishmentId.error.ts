import { NotFoundException } from '@nestjs/common';

export class UserEstablishmentNotFound extends NotFoundException {
  constructor() {
    super('User not found');
  }
}
