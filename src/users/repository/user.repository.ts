import { PrismaService } from '@/shared/prisma/prisma.service';
import type { CreateUserData, IUserRepository } from '../domain/interface/user.interface';
import { Injectable } from '@nestjs/common';
import { User as DomainUser } from '../domain/entity/user.entity';
import { UserMapper } from '../mapper/user.mapper';
import { UserNotFound } from '../app/Error/user-not-found';

/** Implementa a persistência de usuários com Prisma. */
@Injectable()
export class UserRepository implements IUserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createUser(data: CreateUserData): Promise<DomainUser> {
    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        authUserId: data.authUserId,
        role: data.role,
      },
    });

    return UserMapper.toDomain(user);
  }

  async findUserById(id: string): Promise<DomainUser | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    return user ? UserMapper.toDomain(user) : null;
  }

  /** Busca o usuário local pelo identificador da conta de autenticação. */
  async findUserByAuthUserId(authUserId: string): Promise<DomainUser | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        authUserId,
        deletedAt: null,
      },
    });

    return user ? UserMapper.toDomain(user) : null;
  }

  async findUserByName(name: string): Promise<DomainUser | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        name,
        deletedAt: null,
      },
    });

    return user ? UserMapper.toDomain(user) : null;
  }

  async findUserByEmail(email: string): Promise<DomainUser | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });

    return user ? UserMapper.toDomain(user) : null;
  }

  /** Desativa o usuário sem remover o histórico e executa callback antes do commit. */
  async softDeleteUser(id: string, beforeCommit?: () => Promise<void>): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.findFirst({
        where: {
          id,
          deletedAt: null,
        },
      });

      if (!user) {
        throw new UserNotFound();
      }

      await tx.user.update({
        where: {
          id: user.id,
          deletedAt: null,
        },
        data: {
          deletedAt: new Date(),
          email: `deleted_${user.id}_${user.email}`,
        },
      });

      if (beforeCommit) {
        await beforeCommit();
      }
    });
  }

  async updateUser(user: DomainUser): Promise<DomainUser> {
    const updatedUser = await this.prisma.user.update({
      where: {
        id: user.id,
        deletedAt: null,
      },
      data: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    return UserMapper.toDomain(updatedUser);
  }
}
