import { ICreateEstablishment } from '@/establishment/domain/interface/createEstablishment.interface';
import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { SameCnpjEstablishment } from '../Error/sameCnpjEstablishment.error';
import { UserEstablishmentNotFound } from '../Error/findUserEstablishmentId.error';

@Injectable()
export class CreateEstablishmentService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async CreateEstablishment(data: ICreateEstablishment) {
    const establishmentCnpj = await this.establishmentRepository.findEstablishmentByCnpj(data.cnpj);
    if (establishmentCnpj) throw new SameCnpjEstablishment();

    const userId = await this.userRepository.findUserById(data.userId);
    if (!userId) throw new UserEstablishmentNotFound();

    // save in db
    return this.establishmentRepository.createEstablishment({
      ...data,
    });
  }
}
