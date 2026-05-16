import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/http.js';
export function notFound(req: Request, _res: Response, next: NextFunction) { next(new AppError(404, `Route not found: ${req.method} ${req.path}`, 'NOT_FOUND')); }
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  const anyErr = err as any;
  const isApp = err instanceof AppError || typeof anyErr.statusCode === 'number';
  res.status(isApp ? anyErr.statusCode : 500).json({ success: false, error: { code: anyErr.code ?? (isApp ? 'APP_ERROR' : 'INTERNAL_SERVER_ERROR'), message: isApp ? err.message : 'Internal server error', issues: anyErr.issues } });
}
