import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch() // 모든 예외를 잡는다
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // 1) HttpException인지 일반 Error인지 판별
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = this.extractMessage(exception);

    // 2) 에러 응답 포맷 구성 (성공 응답과 최상위 구조를 맞춤)
    const errorResponse = {
      success: false,
      data: null,
      error: {
        statusCode: status,
        message,
        path: request.url,
      },
      timestamp: new Date().toISOString(),
    };

    // 3) 로깅
    if (status >= 500) {
      this.logger.error(
        `${request.method} ${request.url} ${status} - ${message}`,
        exception instanceof Error ? exception.stack : ''
      );
    } else {
      this.logger.warn(
        `${request.method} ${request.url} ${status} - ${message}`
      );
    }

    // 4) 응답 전송
    response.status(status).json(errorResponse);
  }

  // 예외 객체에서 메시지를 추출하는 헬퍼 메서드
  private extractMessage(exception: unknown): string | string[] {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      if (typeof response === 'string') {
        return response;
      }
      // ValidationPipe가 던지는 예외는 message가 배열일 수 있다
      return (response as any).message || exception.message;
    }

    if (exception instanceof Error) {
      // 5xx 에러는 실제 메시지를 숨긴다 (보안)
      return '서버 내부 오류가 발생했습니다';
    }

    return '알 수 없는 오류가 발생했습니다';
  }
}
