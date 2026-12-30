import { Injectable } from '@nestjs/common';
import { IEstablishmentRepository } from '../domain/interface/establishment.interface';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { Establishment as DomainEstablishment } from '../domain/entity/establishment.entity';
import { ICreateEstablishment } from '../domain/interface/createEstablishment.interface';
import { EstablishmentMapper } from '../mapper/establishment.mapper';
import { Prisma } from 'generated/prisma/client';
import { normalizeCnpj } from '@/shared/validators/cnpj.validator';

/** Implementa a persistência de estabelecimentos com Prisma. */
@Injectable()
export class EstablishmentRepository implements IEstablishmentRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createEstablishment(data: ICreateEstablishment): Promise<DomainEstablishment> {
    const normalizedCnpj = normalizeCnpj(data.cnpj);

    const establishment = await this.prisma.establishment.create({
      data: {
        userId: data.userId,
        name: data.name,
        type: data.type,
        logo: data.logo,
        cnpj: normalizedCnpj ?? data.cnpj,
      },
    });

    return EstablishmentMapper.toDomain(establishment);
  }

  async findEstablishmentById(id: string): Promise<DomainEstablishment | null> {
    const establishment = await this.prisma.establishment.findUnique({
      where: {
        id,
        deletedAt: null,
      },
    });

    return establishment ? EstablishmentMapper.toDomain(establishment) : null;
  }

  async findEstablishmentByCnpj(cnpj: string): Promise<DomainEstablishment | null> {
    const normalizedCnpj = normalizeCnpj(cnpj);
    if (!normalizedCnpj) return null;

    const establishment = await this.prisma.establishment.findUnique({
      where: {
        cnpj: normalizedCnpj,
        deletedAt: null,
      },
    });

    return establishment ? EstablishmentMapper.toDomain(establishment) : null;
  }

  async findEstablishmentsByName(name: string): Promise<DomainEstablishment[]> {
    const establishment = await this.prisma.establishment.findMany({
      where: {
        name,
        deletedAt: null,
      },
    });

    return establishment.map((establishments) => EstablishmentMapper.toDomain(establishments));
  }

  async findEstablishmentsByType(type: string[]): Promise<DomainEstablishment[]> {
    const establishment = await this.prisma.establishment.findMany({
      where: {
        deletedAt: null,
        type: {
          in: type,
        },
      },
    });

    return establishment.map((establishments) => EstablishmentMapper.toDomain(establishments));
  }

  async findEstablishmentByManager(userId: string): Promise<DomainEstablishment[]> {
    const establishment = await this.prisma.establishment.findMany({
      where: {
        userId,
        deletedAt: null,
      },
    });

    return establishment.map((establishment) => EstablishmentMapper.toDomain(establishment));
  }

  async deleteEstablishment(id: string): Promise<void> {
    await this.prisma.establishment.updateMany({
      where: {
        id,
        deletedAt: null,
      },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  async updateEstablishment(
    establishment: DomainEstablishment,
  ): Promise<DomainEstablishment | null> {
    try {
      const establishments = await this.prisma.establishment.update({
        where: {
          id: establishment.id,
          deletedAt: null,
        },
        data: {
          name: establishment.name,
          type: establishment.type,
          logo: establishment.logo,
        },
      });

      return EstablishmentMapper.toDomain(establishments);
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        return null;
      }

      throw error;
    }
  }
}
