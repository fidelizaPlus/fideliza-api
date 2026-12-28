import { type Env, envSchema } from './env/envSchema';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './shared/prisma/prismaService.module';
import { UserModule } from './users/user.module';
import { HealthModule } from './health/health.module';
import { CampaignModule } from './campaign/campaign.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { LoggerModule } from 'nestjs-pino';
import { CustomLogger } from './logs/custom.logger';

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

    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<Env, true>) => {
        const isProduction = configService.get('NODE_ENV', { infer: true }) === 'production';
        const logLevel = configService.get('LOG_LEVEL', { infer: true });

        return {
          pinoHttp: {
            level: logLevel ?? (isProduction ? 'info' : 'debug'),
            redact: ['req.headers.authorization'],
            transport: isProduction
              ? undefined
              : {
                  target: 'pino-pretty',
                  options: {
                    singleLine: true,
                  },
                },
          },
        };
      },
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
    CustomLogger,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
