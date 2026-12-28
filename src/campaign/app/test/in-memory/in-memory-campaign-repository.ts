/* eslint-disable @typescript-eslint/require-await */
import { Campaign } from '@/campaign/domain/entity/campaign.entity';
import type {
  CreateCampaignData,
  ICampaignRepository,
} from '@/campaign/domain/interface/campaign.interface';
import { randomUUID } from 'node:crypto';
import { CampaignNotFound } from '../../Error/campaign-not-found';
import { Status } from '@/campaign/domain/enum/status.enum';

export class InMemoryCampaignRepository implements ICampaignRepository {
  public items: Campaign[] = [];

  async createCampaign(data: CreateCampaignData) {
    const createdAt = new Date();
    const updatedAt = createdAt;
    const campaign = new Campaign(
      randomUUID(),
      data.managerId,
      data.title,
      data.description,
      data.status,
      data.startDate,
      data.endDate,
      createdAt,
      updatedAt,
    );

    this.items.push(campaign);

    return campaign;
  }

  async findCampaignById(id: string) {
    const campaign = this.items.find((item) => item.id === id && !item.deletedAt);

    return campaign ?? null;
  }

  async findCampaignByTitle(title: string) {
    const campaign = this.items.find((item) => item.title === title && !item.deletedAt);

    return campaign ?? null;
  }

  async findCampaignByManager(managerId: string) {
    return this.items.filter((item) => item.managerId === managerId && !item.deletedAt);
  }

  async activateCampaignsIfReady(now: Date): Promise<number> {
    let count = 0;

    this.items = this.items.map((campaign) => {
      if (
        campaign.deletedAt ||
        campaign.status !== Status.SCHEDULED ||
        campaign.startDate > now ||
        campaign.endDate <= now
      ) {
        return campaign;
      }

      count += 1;

      return new Campaign(
        campaign.id,
        campaign.managerId,
        campaign.title,
        campaign.description,
        Status.ACTIVE,
        campaign.startDate,
        campaign.endDate,
        campaign.createdAt,
        now,
        campaign.deletedAt,
        campaign.finishedAt,
      );
    });

    return count;
  }

  async finishCampaignIfExpired(now: Date): Promise<number> {
    let count = 0;

    this.items = this.items.map((campaign) => {
      if (campaign.deletedAt || campaign.status !== Status.ACTIVE || campaign.endDate > now) {
        return campaign;
      }

      count += 1;

      return new Campaign(
        campaign.id,
        campaign.managerId,
        campaign.title,
        campaign.description,
        Status.FINISHED,
        campaign.startDate,
        campaign.endDate,
        campaign.createdAt,
        now,
        campaign.deletedAt,
        now,
      );
    });

    return count;
  }

  async updateCampaign(campaign: Campaign) {
    const index = this.items.findIndex((item) => item.id === campaign.id && !item.deletedAt);

    if (index === -1) throw new CampaignNotFound();

    this.items[index] = campaign;

    return campaign;
  }

  async updateCampaignStatus(campaignId: string, status: Status) {
    const index = this.items.findIndex((item) => item.id === campaignId && !item.deletedAt);

    if (index === -1) throw new CampaignNotFound();

    this.items[index] = {
      ...this.items[index],
      status,
    };

    return this.items[index];
  }

  async deleteCampaign(id: string) {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) throw new CampaignNotFound();

    this.items.splice(index, 1);
  }

  async softDeleteCampaign(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) throw new CampaignNotFound();

    const now = new Date();

    this.items[index] = {
      ...this.items[index],
      updatedAt: now,
      deletedAt: now,
    };
  }
}
