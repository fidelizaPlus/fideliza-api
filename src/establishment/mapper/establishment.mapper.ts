import { Establishment as PrismaEstablishment } from 'generated/prisma/client';
import { Establishment as DomainEstablishment } from '../domain/entity/establishment.entity';

/** Converte registros do Prisma na entidade de estabelecimento do domínio. */
export class EstablishmentMapper {
  /** Mapeia o estabelecimento do Prisma para a entidade de domínio. */
  static toDomain(establishment: PrismaEstablishment): DomainEstablishment {
    return new DomainEstablishment(
      establishment.id,
      establishment.userId,
      establishment.name,
      establishment.type,
      establishment.logo ?? null,
      establishment.cnpj,
      establishment.createdAt,
      establishment.updatedAt,
      establishment.deletedAt ?? undefined,
    );
  }
}
