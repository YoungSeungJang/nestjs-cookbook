import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../enums/role.enum';
import { Request } from 'express';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. 핸들러 또는 클래스에 설정된 역할 메타데이터 조회
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 2. @Roles() 데코레이터가 없으면 역할 제한 없음 → 통과
    if (!requiredRoles) {
      return true;
    }

    // 3. SimpleAuthGuard에서 저장한 사용자 정보 가져오기
    const { user } = context.switchToHttp().getRequest<Request>();

    if (!user) {
      throw new ForbiddenException('사용자 정보가 없습니다.');
    }

    // 4. 사용자의 역할이 필요한 역할 목록에 포함되는지 확인
    const hasRole = requiredRoles.includes(user.role);

    if (!hasRole) {
      throw new ForbiddenException(
        `이 작업을 수행하려면 다음 역할 중 하나가 필요합니다: ${requiredRoles.join(', ')}`
      );
    }

    return true;
  }
}
