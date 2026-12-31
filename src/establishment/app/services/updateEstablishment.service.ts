import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { IUpdateEstablishment } from '@/establishment/domain/interface/updateEstablishment.interface';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { NotManager } from '@/shared/errors/not-manager.error';
import { Role } from '@/users/domain/enum/user.enum';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { EstablishmentNotFound } from '../Error/establishmentNotFound.error';
import { Establishment } from '@/establishment/domain/entity/establishment.entity';
import { NotOwnerOfEstablishment } from '../Error/notOwnerOfEstablishment.error';

/** Atualiza os dados de um estabelecimento pertencente ao gestor autenticado. */
@Injectable()
export class UpdateEstablishmentService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Valida o gestor e atualiza os campos permitidos do estabelecimento. */
  async updateEstablishment(
    establishmentId: string,
    managerId: string,
    data: IUpdateEstablishment,
  ) {
    const manager = await this.userRepository.findUserById(managerId);
    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    const establishment = await this.establishmentRepository.findEstablishmentById(establishmentId);
    if (!establishment) throw new EstablishmentNotFound();
    if (establishment.userId !== manager.id) throw new NotOwnerOfEstablishment();

    // save in db
    const updatedEstablishment = new Establishment(
      establishment.id,
      establishment.userId,
      data.name ?? establishment.name,
      data.type ?? establishment.type,
      data.logo !== undefined ? data.logo : establishment.logo,
      establishment.cnpj,
      establishment.createdAt,
      new Date(),
      establishment.deletedAt,
    );

    const updated = await this.establishmentRepository.updateEstablishment(updatedEstablishment);
    if (!updated) throw new EstablishmentNotFound();

    return updated;
  }
}
