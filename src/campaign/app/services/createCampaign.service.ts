import { Status } from '@/campaign/domain/enum/status.enum';
import { CAMPAIGN_REPOSITORY } from '@/campaign/domain/interface/campaign.interface';
import type {
  CreateCampaignData,
  ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { Inject, Injectable } from '@nestjs/common';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import type { IUserRepository } from '@/users/domain/interface/user.interface';
import { Role } from '@/users/domain/enum/user.enum';
import { NotManager } from '@/shared/errors/not-manager.error';
import { InvalidCampaignDate } from '../Error/invalid-campaign-date';
import { InvalidDate } from '../Error/invalid-date';
import { CampaignStartDateInPast } from '../Error/startDate-past';

/** Valida o gestor e as datas antes de criar campanhas sempre em rascunho. */
@Injectable()
export class CreateCampaignService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Cria uma campanha para um gestor, desde que o início não esteja no passado e o fim seja posterior ao início. */
  async campaignCreate(data: Omit<CreateCampaignData, 'status'>) {
    const manager = await this.userRepository.findUserById(data.managerId);

    if (!manager) throw new ManagerNotFound();

    if (manager.role !== Role.MANAGER) throw new NotManager();

    // verifying date
    if (
      !(data.startDate instanceof Date) ||
      !(data.endDate instanceof Date) ||
      Number.isNaN(data.startDate.getTime()) ||
      Number.isNaN(data.endDate.getTime())
    )
      throw new InvalidDate();

    //start date now in past
    const now = new Date();
    if (data.startDate < now) throw new CampaignStartDateInPast();

    //
    if (data.endDate <= data.startDate) throw new InvalidCampaignDate();

    // save in db
    return this.campaignRepository.createCampaign({
      ...data,
      status: Status.DRAFT,
    });
  }
}
