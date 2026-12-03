import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;
    const now = Date.now();

    // ① 요청 시점: 어떤 요청이 들어왔는지 기록
    this.logger.log(`[Request] ${method} ${url}`);

    return next.handle().pipe(
      // ② 응답 시점: 처리 시간을 기록
      tap(() => {
        const elapsed = Date.now() - now;
        this.logger.log(`[Response] ${method} ${url} - ${elapsed}ms`);
      })
    );
  }
}
