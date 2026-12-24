import 'dotenv/config';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

/** Gerencia a conexão do Prisma com o PostgreSQL durante o ciclo de vida da aplicação. */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const connectionString: string | undefined = process.env.DATABASE_URL;

    if (connectionString === undefined) {
      throw new Error('DATABASE_URL is not configured');
    }

    const adapter = new PrismaPg({
      connectionString,
    });

    super({
      adapter,
      log: ['warn', 'error'],
    });
  }

  /** Abre a conexão com o banco quando o módulo é iniciado. */
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  /** Fecha a conexão com o banco quando o módulo é encerrado. */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
