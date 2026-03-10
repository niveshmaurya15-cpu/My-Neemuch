import { Request, Response, NextFunction } from 'express';

export function validateBody(_schemaName: string) {
  return (_req: Request, _res: Response, next: NextFunction) => next();
}
