import type { SimpleUser } from '../common/data/users.data';

// Express의 Request 타입에 user 속성을 추가한다
// SimpleAuthGuard에서 request.user에 값을 넣고, RolesGuard에서 꺼내 사용한다
declare global {
  namespace Express {
    interface Request {
      user?: SimpleUser;
    }
  }
}
