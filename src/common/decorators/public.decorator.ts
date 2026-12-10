import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * 전역 AuthGuard가 적용된 상태에서, 특정 라우트를 인증 없이 접근 가능하게 만드는 데코레이터.
 *
 * 사용법:
 *   @Public()
 *   @Get('posts')
 *   findAll() { ... }   // 인증 없이 접근 가능
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
