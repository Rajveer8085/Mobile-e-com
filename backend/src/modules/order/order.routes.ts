import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAuth, requireAdmin } from '../../middleware/auth';
import {
  checkoutSchema,
  orderQuerySchema,
  updateOrderStatusSchema,
} from './order.schema';
import {
  adminListOrders,
  adminUpdateOrderStatus,
  checkout,
  getMyOrder,
  listMyOrders,
} from './order.controller';

const router = Router();

// Customer
router.post('/checkout', requireAuth, validate(checkoutSchema), asyncHandler(checkout));
router.get('/mine', requireAuth, asyncHandler(listMyOrders));
router.get('/mine/:orderNumber', requireAuth, asyncHandler(getMyOrder));

// Admin
router.get('/', requireAdmin, validate(orderQuerySchema, 'query'), asyncHandler(adminListOrders));
router.patch('/:id/status', requireAdmin, validate(updateOrderStatusSchema), asyncHandler(adminUpdateOrderStatus));

export default router;
