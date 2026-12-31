import {
  ESTABLISHMENT_REPOSITORY,
  type IEstablishmentRepository,
} from '@/establishment/domain/interface/establishment.interface';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { NotManager } from '@/shared/errors/not-manager.error';
import { Role } from '@/users/domain/enum/user.enum';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class ListEstablishmentsByManagerService {
  constructor(
    @Inject(ESTABLISHMENT_REPOSITORY)
    private readonly establishmentRepository: IEstablishmentRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async listEstablishment(managerId: string) {
    const manager = await this.userRepository.findUserById(managerId);
    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    return await this.establishmentRepository.findEstablishmentByManager(manager.id);
  }
}
