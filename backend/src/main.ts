import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  // Create the NestJS application
  const app = await NestFactory.create(AppModule);

  // Enable cookie parsing middleware
  app.use(cookieParser());

  // Enable CORS for frontend communication
  app.enableCors({
    origin: [
      'http://localhost:3001', 
      'http://localhost:3002', 
      'http://localhost:3000'
    ], // Allow multiple frontend ports
    credentials: true,
  });

  // Set global prefix for all routes
  app.setGlobalPrefix('api');

  // Enable global validation with class-validator
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove properties that are not in the DTO
      forbidNonWhitelisted: true, // Throw error for non-whitelisted properties
      transform: true, // Transform payload to DTO instance
    }),
  );

  // Setup Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('QAcart Courses API')
    .setDescription('API for QAcart Courses Management System')
    .setVersion('1.0')
    .addBearerAuth() // Add JWT authentication to Swagger
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Get port from environment or default to 3000
  const port = process.env.PORT || 3000;
  
  await app.listen(port);
  console.log(`🚀 QAcart Courses API is running on: http://localhost:${port}/api`);
  console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
