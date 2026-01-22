import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common'; // esta linea es fundamental pata las validacioens
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });
  // ESTA LÍNEA ES OBLIGATORIA PARA QUE FUNCIONEN LAS VALIDACIONES
  app.useGlobalPipes(new ValidationPipe());

  await app.listen(3000);
}
bootstrap();
