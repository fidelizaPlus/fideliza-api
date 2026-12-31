import {
  CAMPAIGN_REPOSITORY,
  type ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { type IUserRepository, USER_REPOSITORY } from '@/users/domain/interface/user.interface';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { NotManager } from '@/shared/errors/not-manager.error';
import { Role } from '@/users/domain/enum/user.enum';
import { ManagerNotFound } from '@/shared/errors/manager-not-found.error';
import { CampaignNotFound } from '../Error/campaign-not-found';
import { NotCampaignOwner } from '../Error/not-campaign-owner';
import type { IUpdateCampaignData } from '@/campaign/domain/interface/updateCampaignData.interface';
import { InvalidCampaignDate } from '../Error/invalid-campaign-date';
import { InvalidDate } from '../Error/invalid-date';
import { CampaignStartDateInPast } from '../Error/startDate-past';
import { Campaign } from '@/campaign/domain/entity/campaign.entity';
import { Status } from '@/campaign/domain/enum/status.enum';

/** Edita campanhas em rascunho pertencentes ao gestor autenticado. */
@Injectable()
export class UpdateCampaignService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,

    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  /** Só permite editar campanhas em rascunho e valida as datas antes de salvar as alterações. */
  async updateCampaign(campaignId: string, managerId: string, data: IUpdateCampaignData) {
    const manager = await this.userRepository.findUserById(managerId);

    if (!manager) throw new ManagerNotFound();
    if (manager.role !== Role.MANAGER) throw new NotManager();

    const campaign = await this.campaignRepository.findCampaignById(campaignId);

    if (!campaign) throw new CampaignNotFound();
    if (campaign.managerId !== manager.id) throw new NotCampaignOwner();
    if (campaign.status !== Status.DRAFT)
      throw new BadRequestException('Only draft campaigns can be updated');

    const startDate = data.startDate ?? campaign.startDate;
    const endDate = data.endDate ?? campaign.endDate;

    if (
      !(startDate instanceof Date) ||
      !(endDate instanceof Date) ||
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      throw new InvalidDate();
    }

    const now = new Date();
    if (startDate < now) {
      throw new CampaignStartDateInPast();
    }

    if (endDate <= startDate) throw new InvalidCampaignDate();

    const updatedCampaign = new Campaign(
      campaign.id,
      campaign.managerId,
      data.title ?? campaign.title,
      data.description ?? campaign.description,
      campaign.status,
      startDate,
      endDate,
      campaign.createdAt,
      new Date(),
      campaign.deletedAt,
      campaign.finishedAt,
    );

    return this.campaignRepository.updateCampaign(updatedCampaign);
  }
}
