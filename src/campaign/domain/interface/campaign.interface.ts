import { Campaign } from '../entity/campaign.entity';
import { Status } from '../enum/status.enum';

/** Dados necessários para criar uma campanha no repositório. */
export interface CreateCampaignData {
  managerId: string;
  title: string;
  description: string;
  status: Status;
  startDate: Date;
  endDate: Date;
}

/** Define as operações para consultar, criar, atualizar e excluir campanhas no banco. */
export interface ICampaignRepository {
  createCampaign(data: CreateCampaignData): Promise<Campaign>;
  findCampaignById(id: string): Promise<Campaign | null>;
  findCampaignByTitle(title: string): Promise<Campaign | null>;
  findCampaignByManager(managerId: string): Promise<Campaign[]>;
  findScheduledCampaignsReadyToActivate(now: Date): Promise<Campaign[]>;
  findExpiredActiveCampaigns(now: Date): Promise<Campaign[]>;
  activateCampaignIfReady(id: string, now: Date): Promise<boolean>;
  finishCampaignIfExpired(id: string, now: Date): Promise<boolean>;
  updateCampaign(campaign: Campaign): Promise<Campaign>;
  updateCampaignStatus(campaignId: string, status: Status): Promise<Campaign>;
  deleteCampaign(id: string): Promise<void>;
  softDeleteCampaign(id: string): Promise<void>;
}

// injection token
export const CAMPAIGN_REPOSITORY = Symbol('CAMPAIGN_REPOSITORY');
