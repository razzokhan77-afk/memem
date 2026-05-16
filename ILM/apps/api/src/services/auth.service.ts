import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { nanoid } from 'nanoid';
import { prisma } from '../config/db.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/http.js';
import { signAccessToken, signRefreshToken } from '../middleware/auth.js';
export async function register(input: { email: string; password: string; name: string; referralCode?: string }) {
  const exists = await prisma.user.findUnique({ where: { email: input.email } });
  if (exists) throw new AppError(409, 'Email already registered', 'EMAIL_EXISTS');
  const referredBy = input.referralCode ? await prisma.user.findUnique({ where: { referralCode: input.referralCode } }) : null;
  const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_ROUNDS);
  const user = await prisma.user.create({ data: { email: input.email.toLowerCase(), passwordHash, name: input.name, referralCode: nanoid(10), referredById: referredBy?.id, wallet: { create: {} }, readingStreak: { create: {} } } });
  return issueTokens(user);
}
export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user?.passwordHash || user.isBanned) throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new AppError(401, 'Invalid credentials', 'INVALID_CREDENTIALS');
  return issueTokens(user);
}
export async function issueTokens(user: { id: string; email: string; role: any; name: string }) {
  const accessToken = signAccessToken({ id: user.id, email: user.email, role: user.role });
  const refreshToken = signRefreshToken({ id: user.id });
  await prisma.refreshToken.create({ data: { userId: user.id, tokenHash: crypto.createHash('sha256').update(refreshToken).digest('hex'), expiresAt: new Date(Date.now() + 30*24*60*60*1000) } });
  return { user: { id: user.id, email: user.email, role: user.role, name: user.name }, accessToken, refreshToken };
}
