import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config } from './config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableShutdownHooks();
  await app.listen(config.port);

  console.log('');
  console.log(`  API listening on http://localhost:${config.port}`);
  console.log('');
  console.log('    GET  /health');
  console.log('    POST /events/:id/book     <- your task');
  console.log('    GET  /bookings/:id        <- your task');
  console.log('');
}

bootstrap();
