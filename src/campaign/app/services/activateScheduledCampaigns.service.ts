import {
  CAMPAIGN_REPOSITORY,
  type ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class ActivateScheduledService {
  constructor(
    @Inject(CAMPAIGN_REPOSITORY)
    private readonly campaignRepository: ICampaignRepository,
  ) {}

  async activateScheduledCampaign() {
    const now = new Date();

    const campaigns = await this.campaignRepository.findScheduledCampaignsReadyToActivate(now);

    for (const campaign of campaigns) {
      await this.campaignRepository.activateCampaignIfReady(campaign.id, now);
    }
  }
}
