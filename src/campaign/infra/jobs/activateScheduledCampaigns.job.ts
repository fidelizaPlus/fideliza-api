import { ActivateScheduledService } from '@/campaign/app/services/activateScheduledCampaigns.service';
import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

@Injectable()
export class ActivateScheduledCampaignsJob {
  constructor(private readonly activateScheduledService: ActivateScheduledService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async activateScheduled() {
    await this.activateScheduledService.activateScheduledCampaign();
  }
}
