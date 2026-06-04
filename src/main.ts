import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Filtro global de excepciones
  app.useGlobalFilters(new AllExceptionsFilter());

  // Validacion global
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Swagger en http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('HeavyRent API')
    .setDescription('API de alquiler de maquinaria pesada - ESEN')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  app.enableCors();

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log('HeavyRent API corriendo en: http://localhost:' + port);
  console.log('Swagger docs en: http://localhost:' + port + '/api');
}
bootstrap();
