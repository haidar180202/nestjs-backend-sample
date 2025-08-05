import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Items API')
    .setDescription('API documentation untuk Items with NestJS & TypeORM')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(3080);
  console.log('Application running on http://localhost:3000');
  console.log('Swagger UI available on http://localhost:3000/api-docs');
}
bootstrap();
