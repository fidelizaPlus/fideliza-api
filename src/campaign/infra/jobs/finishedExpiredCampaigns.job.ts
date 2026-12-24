import { FinishExpiredCampaignService } from '@/campaign/app/services/finishExpiredCampaigns.service';
import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

/** Job responsável por agendar o encerramento automático de campanhas vencidas. */
@Injectable()
export class FinishExpiredCampaignsJob {
  constructor(private readonly finishedExpiredCampaignService: FinishExpiredCampaignService) {}

  /** Executa o encerramento de campanhas vencidas a cada minuto. */
  @Cron(CronExpression.EVERY_MINUTE)
  async finishExpiredCampaigns() {
    await this.finishedExpiredCampaignService.finishExpiredCampaigns();
  }
}
