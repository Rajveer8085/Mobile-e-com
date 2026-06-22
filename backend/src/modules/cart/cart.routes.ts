import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAuth } from '../../middleware/auth';
import { addItemSchema, replaceCartSchema, updateItemSchema } from './cart.schema';
import { addItem, clearCart, getCart, removeItem, replaceCart, updateItem } from './cart.controller';

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(getCart));
router.put('/', validate(replaceCartSchema), asyncHandler(replaceCart));
router.post('/items', validate(addItemSchema), asyncHandler(addItem));
router.patch('/items/:productId', validate(updateItemSchema), asyncHandler(updateItem));
router.delete('/items/:productId', asyncHandler(removeItem));
router.delete('/', asyncHandler(clearCart));

export default router;
