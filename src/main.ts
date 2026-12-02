import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { LogInterceptor } from './interceptors/log.interceptors.js';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new LogInterceptor()); // Interceptor pode ser global, controller ou de um metodo de controller
  app.useGlobalPipes(new ValidationPipe());

  app.enableCors();

  app.enableShutdownHooks();
  // Por padrão, o Node.js encerra o processo imediatamente ao receber sinais do sistema operacional como SIGTERM ou SIGINT (Ctrl + C no terminal, ou parada de container/serviço), sem acionar os hooks de desligamento do NestJS
  // registra listeners nesses sinais do processo Node para que o NestJS chame app.close() — o que, por sua vez, dispara o seu onModuleDestroy() e executa o this.$disconnect().

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap();
