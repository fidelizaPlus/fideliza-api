import { CAMPAIGN_REPOSITORY } from '@/campaign/domain/interface/campaign.interface';
import type { ICampaignRepository } from '@/campaign/domain/interface/campaign.interface';
import { USER_REPOSITORY, type IUserRepository } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { NotManager } from '@/shared/errors/not-manager.error';
import { Role } from '@/users/domain/enum/user.enum';
import { CampaignNotFound } from '../Error/campaign-not-found';
import { NotCampaignOwner } from '../Error/not-campaign-owner';
import { Status } from '@/campaign/domain/enum/status.enum';

/** Exclui rascunhos fisicamente e aplica soft delete nas demais campanhas. */
@Injectable()
export class DeleteCampaignService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Apaga rascunhos e marca as demais campanhas como excluídas para preservar o histórico. */
  async campaignDelete(campaignId: string, managerId: string) {
    const manager = await this.userRepository.findUserById(managerId);

    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    const campaign = await this.campaignRepository.findCampaignById(campaignId);

    if (!campaign) throw new CampaignNotFound();
    if (campaign.managerId !== manager.id) throw new NotCampaignOwner();

    if (campaign.status === Status.DRAFT) {
      await this.campaignRepository.deleteCampaign(campaign.id);
      return;
    }

    await this.campaignRepository.softDeleteCampaign(campaign.id);
  }
}
