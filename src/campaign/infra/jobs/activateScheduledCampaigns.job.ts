import { ActivateScheduledService } from '@/campaign/app/services/activateScheduledCampaigns.service';
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

/** Job responsável por agendar a ativação automática de campanhas. */
@Injectable()
export class ActivateScheduledCampaignsJob {
  private readonly logger = new Logger(ActivateScheduledCampaignsJob.name);

  constructor(private readonly activateScheduledService: ActivateScheduledService) {}

  /** Executa a ativação das campanhas agendadas a cada minuto. */
  @Cron(CronExpression.EVERY_MINUTE, { waitForCompletion: true })
  async activateScheduled() {
    try {
      const activatedCount = await this.activateScheduledService.activateScheduledCampaign();

      if (activatedCount > 0) {
        this.logger.log(`${activatedCount} scheduled campaign(s) activated`);
      }
    } catch (error) {
      this.logger.error(
        'Failed to activate scheduled campaigns',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }
}
