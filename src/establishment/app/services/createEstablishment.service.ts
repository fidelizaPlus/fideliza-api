import { ICreateEstablishment } from '@/establishment/domain/interface/createEstablishment.interface';
import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { SameCnpjEstablishment } from '../Error/sameCnpjEstablishment.error';
import { UserEstablishmentNotFound } from '../Error/findUserEstablishmentId.error';
import { NotManager } from '@/campaign/app/Error/not-manager';
import { Role } from '@/users/domain/enum/user.enum';
import { isValidCnpj, normalizeCnpj } from '@/shared/validators/cnpj.validator';
import { InvalidCNPJ } from '../Error/invalidCNPJ.error';

/** Cria um estabelecimento após validar o gestor e a unicidade do CNPJ. */
@Injectable()
export class CreateEstablishmentService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Cadastra o estabelecimento quando o gestor existe e o CNPJ não está em uso. */
  async CreateEstablishment(data: ICreateEstablishment) {
    const manager = await this.userRepository.findUserById(data.userId);
    if (!manager) throw new UserEstablishmentNotFound();

    if (manager.role !== Role.MANAGER) throw new NotManager();

    const normalizedCnpj = normalizeCnpj(data.cnpj);
    if (!normalizedCnpj || !isValidCnpj(normalizedCnpj)) throw new InvalidCNPJ();

    const establishmentCnpj =
      await this.establishmentRepository.findEstablishmentByCnpj(normalizedCnpj);
    if (establishmentCnpj) throw new SameCnpjEstablishment();

    // save in db
    return this.establishmentRepository.createEstablishment({
      ...data,
      cnpj: normalizedCnpj,
    });
  }
}
