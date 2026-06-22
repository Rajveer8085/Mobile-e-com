import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAdmin } from '../../middleware/auth';
import { categoryBodySchema } from './category.schema';
import {
  createCategory,
  deleteCategory,
  getCategory,
  listCategories,
  updateCategory,
} from './category.controller';

const router = Router();

router.get('/', asyncHandler(listCategories));
router.get('/:slug', asyncHandler(getCategory));

// Admin
router.post('/', requireAdmin, validate(categoryBodySchema), asyncHandler(createCategory));
router.put('/:id', requireAdmin, validate(categoryBodySchema), asyncHandler(updateCategory));
router.delete('/:id', requireAdmin, asyncHandler(deleteCategory));

export default router;
