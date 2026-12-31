import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class FindEstablishmentsByTypeService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,
  ) {}

  async findByType(types: string[]) {
    if (types.length === 0) return [];

    return await this.establishmentRepository.findEstablishmentsByType(types);
  }
}
