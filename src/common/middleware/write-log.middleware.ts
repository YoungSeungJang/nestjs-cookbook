import { NextFunction, Request } from 'express';

export function writeLogMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.log(`[WRITE] ${req.method} ${req.originalUrl} - 데이터 변경 요청`);
  next();
}
