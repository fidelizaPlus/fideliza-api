import { envSchema } from './env/envSchema';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './shared/prisma/prismaService.module';
import { UserModule } from './users/user.module';
import { HealthModule } from './health/health.module';
import { CampaignModule } from './campaign/campaign.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
          blockDuration: 5000,
        },
      ],
    }),

    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      envFilePath: ['.env'],
      isGlobal: true,
    }),

    ScheduleModule.forRoot(),
    PrismaModule,
    UserModule,
    HealthModule,
    CampaignModule,
  ],

  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
