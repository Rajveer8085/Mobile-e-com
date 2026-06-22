import { randomBytes } from 'node:crypto';
import type { Request, Response } from 'express';
import type { AuthResponse, PublicUser, RegisterResponse } from '@mobcover/shared';
import type { User } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { hashPassword, verifyPassword } from '../../utils/password';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../utils/jwt';
import { REFRESH_COOKIE, clearAuthCookies, setAuthCookies } from '../../utils/cookies';

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    emailVerified: Boolean(user.emailVerified),
    createdAt: user.createdAt.toISOString(),
  };
}

function issueTokens(user: Pick<User, 'id' | 'role'>) {
  const payload = { sub: user.id, role: user.role };
  return { accessToken: signAccessToken(payload), refreshToken: signRefreshToken(payload) };
}

/** Create a fresh verification token for a user and return the verify URL. */
async function createVerification(userId: string): Promise<string> {
  await prisma.verificationToken.deleteMany({ where: { userId } });
  const token = randomBytes(32).toString('hex');
  await prisma.verificationToken.create({
    data: {
      token,
      userId,
      expiresAt: new Date(Date.now() + env.VERIFICATION_TTL_HOURS * 60 * 60 * 1000),
    },
  });
  const verifyUrl = `${env.FRONTEND_URL}/verify-email?token=${token}`;
  // No mailer configured — surface the link in the server log for dev.
  console.log(`\n✉️  Verify email link for user ${userId}:\n   ${verifyUrl}\n`);
  return verifyUrl;
}

export async function register(req: Request, res: Response) {
  const { name, email, password } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw ApiError.conflict('An account with this email already exists');

  const user = await prisma.user.create({
    data: { name, email, passwordHash: await hashPassword(password), cart: { create: {} } },
  });

  const verifyUrl = await createVerification(user.id);

  // Strict policy: do NOT log the user in until the email is verified.
  const body: RegisterResponse = { user: toPublicUser(user), verifyUrl };
  res.status(201).json(body);
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.emailVerified) {
    throw new ApiError(403, 'Please verify your email before logging in.', { code: ['EMAIL_NOT_VERIFIED'] });
  }

  const tokens = issueTokens(user);
  setAuthCookies(res, tokens);
  const body: AuthResponse = { user: toPublicUser(user), tokens };
  res.json(body);
}

export async function verifyEmail(req: Request, res: Response) {
  const { token } = req.body;

  const record = await prisma.verificationToken.findUnique({ where: { token }, include: { user: true } });
  if (!record || record.expiresAt < new Date()) {
    throw ApiError.badRequest('This verification link is invalid or has expired.');
  }

  const user = await prisma.user.update({
    where: { id: record.userId },
    data: { emailVerified: new Date() },
  });
  await prisma.verificationToken.deleteMany({ where: { userId: user.id } });

  // Auto-login on successful verification.
  const tokens = issueTokens(user);
  setAuthCookies(res, tokens);
  const body: AuthResponse = { user: toPublicUser(user), tokens };
  res.json(body);
}

export async function resendVerification(req: Request, res: Response) {
  const { email } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  // Only act for unverified accounts; respond generically either way.
  let verifyUrl: string | undefined;
  if (user && !user.emailVerified) {
    verifyUrl = await createVerification(user.id);
  }
  res.json({ message: 'If an account needs verification, a new link has been generated.', verifyUrl });
}

export async function refresh(req: Request, res: Response) {
  const token = (req.cookies as Record<string, string> | undefined)?.[REFRESH_COOKIE] ?? req.body?.refreshToken;
  if (!token) throw ApiError.unauthorized('No refresh token');

  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw ApiError.unauthorized('Invalid or expired refresh token');
  }

  const user = await prisma.user.findUnique({ where: { id: payload.sub } });
  if (!user) throw ApiError.unauthorized('Account no longer exists');

  const tokens = issueTokens(user);
  setAuthCookies(res, tokens);
  res.json({ tokens });
}

export async function logout(_req: Request, res: Response) {
  clearAuthCookies(res);
  res.json({ message: 'Logged out' });
}

export async function me(req: Request, res: Response) {
  const user = await prisma.user.findUnique({ where: { id: req.user!.sub } });
  if (!user) throw ApiError.notFound('User not found');
  res.json({ user: toPublicUser(user) });
}

export async function updateProfile(req: Request, res: Response) {
  const { name } = req.body;
  const user = await prisma.user.update({ where: { id: req.user!.sub }, data: { name } });
  res.json({ user: toPublicUser(user) });
}

export async function changePassword(req: Request, res: Response) {
  const { currentPassword, newPassword } = req.body;
  const user = await prisma.user.findUnique({ where: { id: req.user!.sub } });
  if (!user || !(await verifyPassword(currentPassword, user.passwordHash))) {
    throw ApiError.badRequest('Current password is incorrect');
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(newPassword) } });
  res.json({ message: 'Password updated' });
}
