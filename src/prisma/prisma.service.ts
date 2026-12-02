import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    // Quando o NestJS inicia o processo de destruição dos módulos (por exemplo, ao fechar a aplicação), ele chama onModuleDestroy() nos providers — e aí o seu await this.$disconnect() fecha a conexão do Prisma com o banco de dados.
    await this.$disconnect();
  }
}
