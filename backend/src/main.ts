/* eslint-disable @typescript-eslint/no-unsafe-call */
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import * as cookieParser from 'cookie-parser';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidUnknownValues: false,
      transform: true,
      exceptionFactory: (errors) => {
        const formatted = errors.map((e) => ({
          field: e.property,
          messages: Object.values(e.constraints!),
        }));

        const flatMsg = formatted
          .map((f) => `${f.field}: ${f.messages.join(', ')}`)
          .join(' | ');

        return new BadRequestException({
          message: flatMsg,
          statusCode: 400,
          errors: formatted,
        });
      },
    }),
  );
  app.enableCors({
    origin: 'http://localhost:6969',
    credentials: true,
    allowedHeaders: [
      'content-type',
      'authorization',
      'x-apollo-operation-name',
      'apollo-require-preflight',
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  });

  await app.listen(process.env.PORT as string);
}
void bootstrap();
