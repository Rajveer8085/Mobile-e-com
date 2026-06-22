import type { Request, Response } from 'express';
import type { Address as PrismaAddress } from '@prisma/client';
import type { SavedAddress } from '@mobcover/shared';
import { prisma } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';

function serialize(a: PrismaAddress): SavedAddress {
  return {
    id: a.id,
    fullName: a.fullName,
    phone: a.phone,
    line1: a.line1,
    line2: a.line2,
    city: a.city,
    state: a.state,
    postalCode: a.postalCode,
    country: a.country,
    isDefault: a.isDefault,
  };
}

export async function listAddresses(req: Request, res: Response) {
  const items = await prisma.address.findMany({
    where: { userId: req.user!.sub },
    orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }],
  });
  res.json({ items: items.map(serialize) });
}

export async function createAddress(req: Request, res: Response) {
  const userId = req.user!.sub;
  const data = req.body;
  const count = await prisma.address.count({ where: { userId } });
  const makeDefault = data.isDefault || count === 0; // first address is default

  const address = await prisma.$transaction(async (tx) => {
    if (makeDefault) await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    return tx.address.create({ data: { ...data, isDefault: makeDefault, userId } });
  });
  res.status(201).json({ address: serialize(address) });
}

export async function updateAddress(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { id } = req.params;
  const existing = await prisma.address.findFirst({ where: { id, userId } });
  if (!existing) throw ApiError.notFound('Address not found');

  const data = req.body;
  const address = await prisma.$transaction(async (tx) => {
    if (data.isDefault) await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    return tx.address.update({ where: { id }, data });
  });
  res.json({ address: serialize(address) });
}

export async function deleteAddress(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { id } = req.params;
  const existing = await prisma.address.findFirst({ where: { id, userId } });
  if (!existing) throw ApiError.notFound('Address not found');
  await prisma.address.delete({ where: { id } });

  // Promote another address to default if we removed the default one.
  if (existing.isDefault) {
    const next = await prisma.address.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } });
    if (next) await prisma.address.update({ where: { id: next.id }, data: { isDefault: true } });
  }
  res.status(204).send();
}

export async function setDefaultAddress(req: Request, res: Response) {
  const userId = req.user!.sub;
  const { id } = req.params;
  const existing = await prisma.address.findFirst({ where: { id, userId } });
  if (!existing) throw ApiError.notFound('Address not found');

  await prisma.$transaction([
    prisma.address.updateMany({ where: { userId }, data: { isDefault: false } }),
    prisma.address.update({ where: { id }, data: { isDefault: true } }),
  ]);
  res.json({ message: 'Default address updated' });
}
