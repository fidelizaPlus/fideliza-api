import {
  CAMPAIGN_REPOSITORY,
  type ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { CampaignNotFound } from '../Error/campaign-not-found';
import { Role } from '@/users/domain/enum/user.enum';
import { NotManager } from '@/shared/errors/not-manager.error';
import { NotCampaignOwner } from '../Error/not-campaign-owner';

/** Busca uma campanha específica garantindo que ela pertença ao gestor autenticado. */
@Injectable()
export class GetCampaignByIdService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Retorna a campanha apenas se o gestor autenticado for o dono dela. */
  async getCampaign(managerId: string, campaignId: string) {
    const manager = await this.userRepository.findUserById(managerId);

    if (!manager) throw new ManagerNotFound();

    if (manager.role !== Role.MANAGER) throw new NotManager();

    const campaign = await this.campaignRepository.findCampaignById(campaignId);

    if (!campaign) throw new CampaignNotFound();

    if (managerId !== campaign.managerId) throw new NotCampaignOwner();

    return campaign;
  }
}
