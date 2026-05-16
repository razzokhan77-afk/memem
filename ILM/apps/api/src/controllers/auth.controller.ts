import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/http.js';
import * as authService from '../services/auth.service.js';
import { env } from '../config/env.js';
export const register = asyncHandler(async (req, res) => ok(res, await authService.register(req.body), 201));
export const login = asyncHandler(async (req, res) => ok(res, await authService.login(req.body.email, req.body.password)));
export const me = asyncHandler(async (req, res) => ok(res, { user: req.user }));

export const googleCallback = asyncHandler(async (req, res) => { const tokens = await authService.issueTokens(req.user as any); res.redirect(`${env.FRONTEND_URL}/auth/login?token=${tokens.accessToken}`); });
