import { Router } from 'express';
import type { Request, Response } from 'express';
import type { AdminCustomer } from '@mobcover/shared';
import { asyncHandler } from '../../utils/asyncHandler';
import { requireAdmin } from '../../middleware/auth';
import { prisma } from '../../config/prisma';

const router = Router();

// Admin: list customers with verification status and order counts.
router.get(
  '/',
  requireAdmin,
  asyncHandler(async (_req: Request, res: Response) => {
    const users = await prisma.user.findMany({
      where: { role: 'CUSTOMER' },
      orderBy: { createdAt: 'desc' },
      include: { _count: { select: { orders: true } } },
    });
    const items: AdminCustomer[] = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      emailVerified: Boolean(u.emailVerified),
      createdAt: u.createdAt.toISOString(),
      orderCount: u._count.orders,
    }));
    res.json({ items });
  }),
);

export default router;
