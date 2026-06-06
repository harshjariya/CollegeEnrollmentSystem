import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation pipes for DTOs as required by specifications
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Configure Swagger API Documentation Engine
  const config = new DocumentBuilder()
    .setTitle('College Course Enrollment API')
    .setDescription('REST API for managing courses and student track enrollments')
    .setVersion('1.0')
    .addBearerAuth() // Allows you to pass JWT tokens for protected Admin paths
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document); // Sets access path to /docs

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: http://localhost:${port}/docs`);
}
bootstrap();