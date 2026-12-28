import { FinishExpiredCampaignService } from '@/campaign/app/services/finishExpiredCampaigns.service';
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

/** Job responsável por agendar o encerramento automático de campanhas vencidas. */
@Injectable()
export class FinishExpiredCampaignsJob {
  private readonly logger = new Logger(FinishExpiredCampaignsJob.name);

  constructor(private readonly finishedExpiredCampaignService: FinishExpiredCampaignService) {}

  /** Executa o encerramento de campanhas vencidas a cada minuto. */
  @Cron(CronExpression.EVERY_MINUTE, { waitForCompletion: true })
  async finishExpiredCampaigns() {
    try {
      const finishedCount = await this.finishedExpiredCampaignService.finishExpiredCampaigns();

      if (finishedCount > 0) {
        this.logger.log(`${finishedCount} expired campaign(s) finished`);
      }
    } catch (error) {
      this.logger.error(
        'Failed to finish expired campaigns',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }
}
