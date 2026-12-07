import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigService } from '@nestjs/config';
import { EnvConfig } from '../config/env.schema.js';

export const DOCUMENT_QUEUE_NAME = 'document-processing';

@Module({
  imports: [
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService<EnvConfig, true>) => ({
        connection: {
          host: configService.get('REDIS_HOST', { infer: true }),
          port: configService.get('REDIS_PORT', { infer: true }),
        },
      }),
    }),
    BullModule.registerQueue({
      name: DOCUMENT_QUEUE_NAME,
    }),
  ],
  exports: [BullModule],
})
export class QueueModule {}
