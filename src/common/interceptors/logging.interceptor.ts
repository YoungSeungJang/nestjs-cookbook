import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;

    // 어떤 컨트롤러의 어떤 메서드가 호출되는지도 알 수 있다
    const className = context.getClass().name;
    const handlerName = context.getHandler().name;

    this.logger.log(
      `[Request] ${method} ${url} → ${className}.${handlerName}()`
    );

    const now = Date.now();

    return next.handle().pipe(
      tap({
        next: () => {
          // 성공 응답
          const response = context.switchToHttp().getResponse<Response>();
          const elapsed = Date.now() - now;
          this.logger.log(
            `[Response] ${method} ${url} - ${response.statusCode} - ${elapsed}ms`
          );
        },
        error: (error) => {
          // 에러 응답
          const elapsed = Date.now() - now;
          this.logger.error(
            `[Error] ${method} ${url} - ${error.status || 500} - ${elapsed}ms - ${error.message}`
          );
        },
      })
    );
  }
}
