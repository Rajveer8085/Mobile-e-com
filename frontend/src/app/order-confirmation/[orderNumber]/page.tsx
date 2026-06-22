'use client';

import { use } from 'react';
import { OrderView } from '@/components/account/OrderView';

export default function OrderConfirmationPage({ params }: { params: Promise<{ orderNumber: string }> }) {
  const { orderNumber } = use(params);
  return <OrderView orderNumber={orderNumber} confirmation />;
}
