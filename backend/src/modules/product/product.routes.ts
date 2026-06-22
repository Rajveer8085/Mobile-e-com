import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAdmin } from '../../middleware/auth';
import { productBodySchema, productQuerySchema } from './product.schema';
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProductBySlug,
  listProducts,
  updateProduct,
} from './product.controller';

const router = Router();

// Public
router.get('/', validate(productQuerySchema, 'query'), asyncHandler(listProducts));
router.get('/slug/:slug', asyncHandler(getProductBySlug));

// Admin
router.get('/:id', requireAdmin, asyncHandler(getProductById));
router.post('/', requireAdmin, validate(productBodySchema), asyncHandler(createProduct));
router.put('/:id', requireAdmin, validate(productBodySchema), asyncHandler(updateProduct));
router.delete('/:id', requireAdmin, asyncHandler(deleteProduct));

export default router;
