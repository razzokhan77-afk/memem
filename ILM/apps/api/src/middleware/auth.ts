import jwt from 'jsonwebtoken';
import type { NextFunction, Request, Response } from 'express';
import { Role } from '@prisma/client';
import { env } from '../config/env.js';
import { prisma } from '../config/db.js';
import { AppError } from '../utils/http.js';
export function signAccessToken(user: { id: string; email: string; role: Role }) { return jwt.sign(user, env.JWT_ACCESS_SECRET, { expiresIn: env.ACCESS_TOKEN_TTL }); }
export function signRefreshToken(user: { id: string }) { return jwt.sign(user, env.JWT_REFRESH_SECRET, { expiresIn: env.REFRESH_TOKEN_TTL }); }
export async function auth(req: Request, _res: Response, next: NextFunction) {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) throw new AppError(401, 'Missing bearer token', 'UNAUTHENTICATED');
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as { id: string };
    const user = await prisma.user.findUnique({ where: { id: payload.id }, select: { id: true, email: true, role: true, isBanned: true } });
    if (!user || user.isBanned) throw new AppError(401, 'Invalid account', 'UNAUTHENTICATED');
    req.user = user; next();
  } catch { next(new AppError(401, 'Invalid or expired token', 'UNAUTHENTICATED')); }
}
export const requireRole = (...roles: Role[]) => (req: Request, _res: Response, next: NextFunction) => {
  if (!req.user) return next(new AppError(401, 'Authentication required', 'UNAUTHENTICATED'));
  if (!roles.includes(req.user.role)) return next(new AppError(403, 'Insufficient permissions', 'FORBIDDEN'));
  next();
};
