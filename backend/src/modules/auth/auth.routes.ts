import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAuth } from '../../middleware/auth';
import {
  changePasswordSchema,
  loginSchema,
  refreshSchema,
  registerSchema,
  resendSchema,
  updateProfileSchema,
  verifyEmailSchema,
} from './auth.schema';
import {
  changePassword,
  login,
  logout,
  me,
  refresh,
  register,
  resendVerification,
  updateProfile,
  verifyEmail,
} from './auth.controller';

// Throttle credential endpoints to slow brute-force attempts.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts, please try again later.' },
});

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), asyncHandler(register));
router.post('/login', authLimiter, validate(loginSchema), asyncHandler(login));
router.post('/verify-email', validate(verifyEmailSchema), asyncHandler(verifyEmail));
router.post('/resend-verification', authLimiter, validate(resendSchema), asyncHandler(resendVerification));
router.post('/refresh', validate(refreshSchema), asyncHandler(refresh));
router.post('/logout', asyncHandler(logout));
router.get('/me', requireAuth, asyncHandler(me));
router.patch('/profile', requireAuth, validate(updateProfileSchema), asyncHandler(updateProfile));
router.post('/change-password', requireAuth, validate(changePasswordSchema), asyncHandler(changePassword));

export default router;
