import { Status } from '../enum/status.enum';

/** Representa a campanha do domínio com seu período, status e datas de controle. */
export class Campaign {
  constructor(
    readonly id: string,
    readonly managerId: string,
    readonly title: string,
    readonly description: string,
    readonly status: Status,
    readonly startDate: Date,
    readonly endDate: Date,
    readonly createdAt: Date,
    readonly updatedAt: Date,
    readonly deletedAt?: Date,
    readonly finishedAt?: Date,
  ) {}
}
