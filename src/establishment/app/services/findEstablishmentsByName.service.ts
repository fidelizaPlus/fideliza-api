import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class FindEstablishmentsByNameService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,
  ) {}

  async findByName(name: string) {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) return [];

    return await this.establishmentRepository.findEstablishmentsByName(trimmedName);
  }
}
