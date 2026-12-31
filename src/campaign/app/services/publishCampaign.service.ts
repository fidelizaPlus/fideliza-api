import {
  CAMPAIGN_REPOSITORY,
  type ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { Inject, Injectable } from '@nestjs/common';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { Role } from '@/users/domain/enum/user.enum';
import { NotManager } from '@/shared/errors/not-manager.error';
import { CampaignNotFound } from '../Error/campaign-not-found';
import { NotCampaignOwner } from '../Error/not-campaign-owner';
import { Status } from '@/campaign/domain/enum/status.enum';
import { CampaignNotDraft } from '../Error/campaign-not-draft';
import { CampaignAlreadyExpired } from '../Error/campaign-already-expired';

/** Valida o gestor e as condições da campanha antes de publicá-la. */
@Injectable()
export class PublishCampaignService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Publica um rascunho do gestor como agendado ou ativo, conforme a data de início. */
  async publish(managerId: string, campaignId: string) {
    const manager = await this.userRepository.findUserById(managerId);

    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    const campaign = await this.campaignRepository.findCampaignById(campaignId);

    if (!campaign) throw new CampaignNotFound();
    if (managerId !== campaign.managerId) throw new NotCampaignOwner();

    if (campaign.status !== Status.DRAFT) throw new CampaignNotDraft();

    const now = new Date();

    if (campaign.endDate <= now) throw new CampaignAlreadyExpired();

    let status = Status.ACTIVE;

    if (campaign.startDate > now) {
      status = Status.SCHEDULED;
    }

    return await this.campaignRepository.updateCampaignStatus(campaign.id, status);
  }
}
