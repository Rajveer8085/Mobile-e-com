import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { validate } from '../../middleware/validate';
import { requireAuth } from '../../middleware/auth';
import { addressBodySchema } from './address.schema';
import {
  createAddress,
  deleteAddress,
  listAddresses,
  setDefaultAddress,
  updateAddress,
} from './address.controller';

const router = Router();

router.use(requireAuth);

router.get('/', asyncHandler(listAddresses));
router.post('/', validate(addressBodySchema), asyncHandler(createAddress));
router.put('/:id', validate(addressBodySchema), asyncHandler(updateAddress));
router.patch('/:id/default', asyncHandler(setDefaultAddress));
router.delete('/:id', asyncHandler(deleteAddress));

export default router;
