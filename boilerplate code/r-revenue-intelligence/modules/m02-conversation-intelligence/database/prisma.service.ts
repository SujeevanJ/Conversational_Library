import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    try {
      await this.$connect();
      console.log('[PrismaService] Connected to database successfully.');
    } catch (err) {
      console.warn('[PrismaService] Database offline. Running in simulator/in-memory mode.', err.message);
    }
  }
}
