import { Injectable } from '@nestjs/common';
import { IEstablishmentRepository } from '../domain/interface/establishment.interface';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { Establishment as DomainEstablishment } from '../domain/entity/establishment.entity';
import { ICreateEstablishment } from '../domain/interface/createEstablishment.interface';
import { EstablishmentMapper } from '../mapper/establishment.mapper';

/** Implementa a persistência de estabelecimentos com Prisma. */
@Injectable()
export class EstablishmentRepository implements IEstablishmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createEstablishment(data: ICreateEstablishment): Promise<DomainEstablishment> {
    const establishment = await this.prisma.establishment.create({
      data: {
        userId: data.userId,
        name: data.name,
        type: data.type,
        logo: data.logo,
        cnpj: data.cnpj,
      },
    });

    return EstablishmentMapper.toDomain(establishment);
  }

  async findEstablishmentById(id: string): Promise<DomainEstablishment | null> {
    const establishment = await this.prisma.establishment.findUnique({
      where: {
        id,
      },
    });

    return establishment ? EstablishmentMapper.toDomain(establishment) : null;
  }

  async findEstablishmentByCnpj(cnpj: string): Promise<DomainEstablishment | null> {
    const establishment = await this.prisma.establishment.findUnique({
      where: {
        cnpj,
      },
    });

    return establishment ? EstablishmentMapper.toDomain(establishment) : null;
  }

  async findEstablishmentsByName(name: string): Promise<DomainEstablishment[]> {
    const establishment = await this.prisma.establishment.findMany({
      where: {
        name,
      },
    });

    return establishment.map((establishments) => EstablishmentMapper.toDomain(establishments));
  }

  async findEstablishmentsByType(type: string[]): Promise<DomainEstablishment[]> {
    const establishment = await this.prisma.establishment.findMany({
      where: {
        type: {
          in: type,
        },
      },
    });

    return establishment.map((establishments) => EstablishmentMapper.toDomain(establishments));
  }

  async findEstablishmentByManager(userId: string): Promise<DomainEstablishment | null> {
    const establishment = await this.prisma.establishment.findFirst({
      where: {
        userId,
      },
    });

    return establishment ? EstablishmentMapper.toDomain(establishment) : null;
  }

  async saveEstablishment(establishments: DomainEstablishment): Promise<void> {
    await this.prisma.establishment.upsert({
      where: {
        id: establishments.id,
      },
      create: {
        id: establishments.id,
        userId: establishments.userId,
        name: establishments.name,
        type: establishments.type,
        logo: establishments.logo,
        cnpj: establishments.cnpj,
      },
      update: {
        name: establishments.name,
        type: establishments.type,
        logo: establishments.logo,
      },
    });
  }

  async deleteEstablishment(id: string): Promise<void> {
    await this.prisma.establishment.delete({
      where: {
        id,
      },
    });
  }

  async updateEstablishment(establishment: DomainEstablishment): Promise<DomainEstablishment> {
    const establishments = await this.prisma.establishment.update({
      where: {
        id: establishment.id,
      },
      data: {
        name: establishment.name,
        type: establishment.type,
        logo: establishment.logo,
      },
    });

    return EstablishmentMapper.toDomain(establishments);
  }
}
