import { Establishment as PrismaEstablishment } from 'generated/prisma/client';
import { Establishment as DomainEstablishment } from '../domain/entity/establishment.entity';

export class EstablishmentMapper {
  static toDomain(establishment: PrismaEstablishment): DomainEstablishment {
    return new DomainEstablishment(
      establishment.id,
      establishment.userId,
      establishment.name,
      establishment.type,
      establishment.logo ?? '',
      establishment.cnpj,
    );
  }
}
