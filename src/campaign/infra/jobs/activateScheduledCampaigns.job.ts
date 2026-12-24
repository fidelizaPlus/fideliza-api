import { ActivateScheduledService } from '@/campaign/app/services/activateScheduledCampaigns.service';
import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

/** Job responsável por agendar a ativação automática de campanhas. */
@Injectable()
export class ActivateScheduledCampaignsJob {
  constructor(private readonly activateScheduledService: ActivateScheduledService) {}

  /** Executa a ativação das campanhas agendadas a cada minuto. */
  @Cron(CronExpression.EVERY_MINUTE)
  async activateScheduled() {
    await this.activateScheduledService.activateScheduledCampaign();
  }
}
