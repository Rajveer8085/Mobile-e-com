import type { Address, Cart, Order } from '@mobcover/shared';
import { apiSlice } from './apiSlice';

interface CheckoutBody {
  shippingAddress: Address;
  paymentMethod: 'COD';
}

export const ordersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Sync the local cart to the server before checkout (server stays price authority).
    replaceCart: builder.mutation<{ cart: Cart }, { items: { productId: string; quantity: number }[] }>({
      query: (body) => ({ url: '/cart', method: 'PUT', body }),
      invalidatesTags: ['Cart'],
    }),
    checkout: builder.mutation<{ order: Order }, CheckoutBody>({
      query: (body) => ({ url: '/orders/checkout', method: 'POST', body }),
      invalidatesTags: ['Cart', 'Orders'],
    }),
    getMyOrders: builder.query<{ items: Order[] }, void>({
      query: () => '/orders/mine',
      providesTags: ['Orders'],
    }),
    getMyOrder: builder.query<{ order: Order }, string>({
      query: (orderNumber) => `/orders/mine/${orderNumber}`,
    }),
  }),
});

export const {
  useReplaceCartMutation,
  useCheckoutMutation,
  useGetMyOrdersQuery,
  useGetMyOrderQuery,
} = ordersApi;
