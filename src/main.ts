import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';
import { setupSwaggerModule } from './utils/swagger.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  setupSwaggerModule(app);

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
