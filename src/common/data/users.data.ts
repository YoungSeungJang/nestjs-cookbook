export interface SimpleUser {
  id: number;
  name: string;
  role: string;
}

export const USERS: SimpleUser[] = [
  { id: 1, name: '김블로거', role: 'user' },
  { id: 2, name: '이작가', role: 'user' },
  { id: 3, name: '관리자', role: 'admin' },
];
