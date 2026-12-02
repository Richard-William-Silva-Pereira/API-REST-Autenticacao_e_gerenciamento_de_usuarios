import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';

@Global()
@Module({
  providers: [PrismaService], // declarando que prisma.service está dentro desse module (prisma.module)
  exports: [PrismaService], // estou disponibilizando o prisma.service para quem quiser importá-lo
})
export class PrismaModule {}
