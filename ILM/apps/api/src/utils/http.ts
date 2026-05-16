import type { Response } from 'express';
export class AppError extends Error { constructor(public statusCode: number, message: string, public code='APP_ERROR') { super(message); } }
export const ok = (res: Response, data: unknown, status=200) => res.status(status).json({ success: true, data });
