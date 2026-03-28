import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v2'); // Prefijo de tu API
  await app.listen(3000);
  console.log('Pokedex API corriendo en http://localhost:3000/api/v2');
}
bootstrap();