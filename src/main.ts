import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { simpleLoggerMiddleware } from './common/middleware/simple-logger.middleware';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // playground.html 에서 접근 가능하도록 설정
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // DTO에 없는 프로퍼티 자동 제거
      forbidNonWhitelisted: true, // DTO에 없는 프로퍼티가 있으면 에러
      transform: true, // 자동 타입 변환
    })
  );
  app.use(simpleLoggerMiddleware);
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
