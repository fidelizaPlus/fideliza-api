import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { EstablishmentNotFound } from '../Error/establishmentNotFound.error';
import { Role } from '@/users/domain/enum/user.enum';
import { NotManager } from '@/shared/errors/not-manager.error';
import { NotOwnerOfEstablishment } from '../Error/notOwnerOfEstablishment.error';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';

@Injectable()
export class DeleteEstablishmentService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async deleteEstablishment(establishmentId: string, managerId: string) {
    const manager = await this.userRepository.findUserById(managerId);
    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    const establishment = await this.establishmentRepository.findEstablishmentById(establishmentId);
    if (!establishment) throw new EstablishmentNotFound();
    if (establishment.userId !== manager.id) throw new NotOwnerOfEstablishment();

    // deletando do bd
    await this.establishmentRepository.deleteEstablishment(establishment.id);
  }
}
