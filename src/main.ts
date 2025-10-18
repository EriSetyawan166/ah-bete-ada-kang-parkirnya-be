import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { WinstonModule } from 'nest-winston';
import { loggerInstance } from 'src/logger/winston.logger';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import { HttpExceptionFilter } from './filters/http-exception.filter';




async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      instance: loggerInstance,
    }),
  });

  // Enable CORS
  app.enableCors({
    origin: ['http://localhost:5173', 'http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe());
  app.use(cookieParser());

  const apiDocsPortal = new DocumentBuilder()
    .setTitle('Service name')
    .setDescription('API Documentation for Service name')
    .setVersion('1.0')
    .setContact(
      'Muhammad Eri Setyawan',
      'https://www.linkedin.com/in/muhammad-eri-setyawan-72169b213/',
      'muhammad.eri@infomedia.co.id',
    )
    .addBearerAuth()
    .build();
  
  const apiDocumentFactory = () =>
    SwaggerModule.createDocument(app, apiDocsPortal, {
      include: [
      ],
    });

  SwaggerModule.setup('api', app, apiDocumentFactory);

  // app.use(helmet());

  app.useGlobalInterceptors(new TransformInterceptor());

  app.useGlobalFilters(new HttpExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
