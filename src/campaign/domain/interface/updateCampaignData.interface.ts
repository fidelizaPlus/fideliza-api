/** Campos opcionais permitidos na atualização de uma campanha. */
export interface IUpdateCampaignData {
  title?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
}
