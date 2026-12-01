import { NestFactory } from '@nestjs/core';
import * as dotenv from 'dotenv';
import { AppModule } from './app.module';
import { setupApp } from './app.setup';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule);
  setupApp(app);
  await app.listen(process.env.PORT ?? 7071);
}
bootstrap();
