import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * 요청 객체에서 현재 인증된 유저 정보를 추출하는 파라미터 데코레이터.
 *
 * Guard(SimpleAuthGuard)가 request.user에 저장한 유저 정보를 가져온다.
 *
 * 사용법:
 *   @CurrentUser()          → 유저 객체 전체 반환 { id, email, name, role }
 *   @CurrentUser('id')      → 유저 id만 반환
 *   @CurrentUser('email')   → 유저 email만 반환
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      return null;
    }

    // data가 있으면 특정 필드만, 없으면 전체 유저 객체 반환
    return data ? user[data] : user;
  }
);
