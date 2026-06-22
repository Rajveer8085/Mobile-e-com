import type { Response } from 'express';
import { env } from '../config/env';
import type { AuthTokens } from '@mobcover/shared';

export const ACCESS_COOKIE = 'access_token';
export const REFRESH_COOKIE = 'refresh_token';

const ACCESS_MAX_AGE = 15 * 60 * 1000; // 15m
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30d

const baseOptions = {
  httpOnly: true,
  // Lax works for same-site localhost (different ports). In production behind a
  // different API domain you'd switch to sameSite 'none' + secure.
  sameSite: 'lax' as const,
  secure: env.isProd,
  path: '/',
};

/** Set httpOnly auth cookies on the response. */
export function setAuthCookies(res: Response, tokens: AuthTokens) {
  res.cookie(ACCESS_COOKIE, tokens.accessToken, { ...baseOptions, maxAge: ACCESS_MAX_AGE });
  res.cookie(REFRESH_COOKIE, tokens.refreshToken, { ...baseOptions, maxAge: REFRESH_MAX_AGE });
}

/** Clear auth cookies (logout). */
export function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, baseOptions);
  res.clearCookie(REFRESH_COOKIE, baseOptions);
}
