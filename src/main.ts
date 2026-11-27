import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { simpleLoggerMiddleware } from './common/middleware/simple-logger.middleware';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // playground.html 에서 접근 가능하도록 설정
  app.use(simpleLoggerMiddleware);
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
