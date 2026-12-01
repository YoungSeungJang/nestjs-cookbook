import { Role } from '../enums/role.enum';

export interface SimpleUser {
  id: number;
  name: string;
  role: Role;
}

export const USERS: SimpleUser[] = [
  { id: 1, name: '김블로거', role: Role.User },
  { id: 2, name: '이작가', role: Role.User },
  { id: 3, name: '관리자', role: Role.Admin },
];
