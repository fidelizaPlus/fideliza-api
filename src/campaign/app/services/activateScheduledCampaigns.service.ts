import {
  CAMPAIGN_REPOSITORY,
  type ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { Inject, Injectable } from '@nestjs/common';

/** Responsável por ativar campanhas agendadas quando chega a data de início. */
@Injectable()
export class ActivateScheduledService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,
  ) {}

  /** Ativa campanhas agendadas cujo início já chegou e que ainda não expiraram. */
  async activateScheduledCampaign() {
    const now = new Date();

    const campaigns = await this.campaignRepository.findScheduledCampaignsReadyToActivate(now);

    for (const campaign of campaigns) {
      await this.campaignRepository.activateCampaignIfReady(campaign.id, now);
    }
  }
}
