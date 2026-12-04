import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { CommonModule } from './common/common.module';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

@Module({
  imports: [CommonModule, UsersModule, PostsModule, CommentsModule],
  controllers: [],
  providers: [
    // 순서: LoggingInterceptor → TransformInterceptor
    // Logging이 먼저 등록되므로, 요청 시점에는 Logging이 먼저,
    // 응답 시점에는 Transform이 먼저 실행된다.
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: TransformInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // LoggerMiddleware를 모든 라우트에 적용
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
