import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator';
import { USERS } from '../data/users.data';
import { Request } from 'express';

@Injectable()
export class SimpleAuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. @Public() 데코레이터가 있으면 인증을 건너뜀
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    // 2. x-user-id 헤더에서 사용자 ID 추출
    const request = context.switchToHttp().getRequest<Request>();
    const userIdHeader = request.headers['x-user-id'];

    if (!userIdHeader) {
      throw new ForbiddenException(
        '인증이 필요합니다. x-user-id 헤더를 포함해주세요.'
      );
    }

    if (typeof userIdHeader !== 'string') {
      throw new ForbiddenException(
        'x-user-id 헤더는 단일 문자열이어야 합니다.'
      );
    }
    const userId = parseInt(userIdHeader, 10);

    if (isNaN(userId)) {
      throw new ForbiddenException('x-user-id 헤더는 숫자여야 합니다.');
    }

    // 3. 사용자 ID로 사용자 조회
    const user = USERS.find((u) => u.id === userId);

    if (!user) {
      throw new ForbiddenException(
        `사용자를 찾을 수 없습니다. (id: ${userId})`
      );
    }

    // 4. 요청 객체에 사용자 정보 첨부 (이후 핸들러나 RolesGuard에서 사용)
    request.user = user;

    return true;
  }
}
