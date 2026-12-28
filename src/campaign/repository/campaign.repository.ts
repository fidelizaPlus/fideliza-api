import { Injectable } from '@nestjs/common';
import type {
  CreateCampaignData,
  ICampaignRepository,
} from '../domain/interface/campaign.interface';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { Campaign as DomainCampaign } from '../domain/entity/campaign.entity';
import { CampaignMapper } from '@/campaign/mapper/campaign.mapper';
import { Status } from '../domain/enum/status.enum';

/** Implementa a persistência de campanhas com Prisma. */
@Injectable()
export class CampaignRepository implements ICampaignRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createCampaign(data: CreateCampaignData): Promise<DomainCampaign> {
    const campaign = await this.prisma.campaign.create({
      data: {
        managerId: data.managerId,
        title: data.title,
        description: data.description,
        status: data.status,
        startDate: data.startDate,
        endDate: data.endDate,
      },
    });

    return CampaignMapper.toDomain(campaign);
  }

  async findCampaignById(id: string): Promise<DomainCampaign | null> {
    const campaign = await this.prisma.campaign.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    return campaign ? CampaignMapper.toDomain(campaign) : null;
  }

  async findCampaignByTitle(title: string): Promise<DomainCampaign | null> {
    const campaign = await this.prisma.campaign.findFirst({
      where: {
        title,
        deletedAt: null,
      },
    });

    return campaign ? CampaignMapper.toDomain(campaign) : null;
  }

  async findCampaignByManager(managerId: string): Promise<DomainCampaign[]> {
    const campaign = await this.prisma.campaign.findMany({
      where: {
        managerId,
        deletedAt: null,
      },
    });

    return campaign.map((campaign) => CampaignMapper.toDomain(campaign));
  }

  /** Ativa a campanha somente se ela ainda estiver agendada e dentro do período válido. */
  async activateCampaignsIfReady(now: Date) {
    const campaign = await this.prisma.campaign.updateMany({
      where: {
        deletedAt: null,
        status: 'SCHEDULED',
        startDate: { lte: now },
        endDate: { gt: now },
      },
      data: {
        status: 'ACTIVE',
      },
    });

    return campaign.count;
  }

  /** Encerra em lote as campanhas ativas cuja data final já passou. */
  async finishCampaignIfExpired(now: Date): Promise<number> {
    const result = await this.prisma.campaign.updateMany({
      where: {
        status: 'ACTIVE',
        deletedAt: null,
        endDate: {
          lte: now,
        },
      },
      data: {
        status: 'FINISHED',
        finishedAt: now,
      },
    });

    return result.count;
  }

  async updateCampaign(campaign: DomainCampaign): Promise<DomainCampaign> {
    const updatedCampaign = await this.prisma.campaign.update({
      where: {
        id: campaign.id,
      },
      data: {
        title: campaign.title,
        description: campaign.description,
        startDate: campaign.startDate,
        endDate: campaign.endDate,
      },
    });

    return CampaignMapper.toDomain(updatedCampaign);
  }

  async updateCampaignStatus(campaignId: string, status: Status): Promise<DomainCampaign> {
    const updatedStatus = await this.prisma.campaign.update({
      where: {
        id: campaignId,
      },
      data: {
        status: status,
      },
    });

    return CampaignMapper.toDomain(updatedStatus);
  }

  async deleteCampaign(id: string): Promise<void> {
    await this.prisma.campaign.deleteMany({
      where: {
        id,
        deletedAt: null,
        status: 'DRAFT',
      },
    });
  }

  /** Marca a campanha como excluída sem remover o registro do banco. */
  async softDeleteCampaign(id: string): Promise<void> {
    await this.prisma.campaign.updateMany({
      where: {
        id,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
