import {ValidationPipe} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import {NestFactory} from '@nestjs/core';
import * as express from 'express';
import {existsSync, mkdirSync} from 'fs';
import {join} from 'path';
import {AppModule} from './app.module';
import {GlobalExceptionFilter} from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new GlobalExceptionFilter());

  const ttsDir = join(process.cwd(), 'storage', 'tts');
  if (!existsSync(ttsDir)) {
    mkdirSync(ttsDir, {recursive: true});
  }
  app.use('/voice-audio', express.static(ttsDir));

  const port = configService.get<number>('PORT', 3000);
  await app.listen(port);
}

void bootstrap();
