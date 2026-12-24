import { Campaign as DomainCampaign } from '@/campaign/domain/entity/campaign.entity';
import { Status } from '@/campaign/domain/enum/status.enum';
import { Campaign as PrismaCampaign } from 'generated/prisma/client';

/** Converte registros do Prisma na entidade de campanha do domínio. */
export class CampaignMapper {
  /** Mapeia a campanha do Prisma para a entidade de domínio. */
  static toDomain(campaign: PrismaCampaign): DomainCampaign {
    return new DomainCampaign(
      campaign.id,
      campaign.managerId,
      campaign.title,
      campaign.description,
      Status[campaign.status],
      campaign.startDate,
      campaign.endDate,
      campaign.createdAt,
      campaign.updatedAt,
      campaign.deletedAt ?? undefined,
      campaign.finishedAt ?? undefined,
    );
  }
}
