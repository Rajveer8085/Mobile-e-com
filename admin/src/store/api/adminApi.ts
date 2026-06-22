import type {
  AdminCustomer,
  AuthResponse,
  Category,
  LoginInput,
  Order,
  OrderStatus,
  Paginated,
  Product,
  ProductInput,
} from '@mobcover/shared';
import { apiSlice } from './apiSlice';

export const adminApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),

    /* -------------------------------- Products ------------------------------- */
    getProducts: builder.query<Paginated<Product>, { q?: string; page?: number } | void>({
      query: (args) => {
        const params = new URLSearchParams({ includeInactive: 'true', pageSize: '50', sort: 'newest' });
        if (args?.q) params.set('q', args.q);
        if (args?.page) params.set('page', String(args.page));
        return `/products?${params.toString()}`;
      },
      providesTags: ['Products'],
    }),
    getProduct: builder.query<{ product: Product }, string>({
      query: (id) => `/products/${id}`,
      providesTags: (_r, _e, id) => [{ type: 'Product', id }],
    }),
    createProduct: builder.mutation<{ product: Product }, ProductInput>({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation<{ product: Product }, { id: string; body: ProductInput }>({
      query: ({ id, body }) => ({ url: `/products/${id}`, method: 'PUT', body }),
      invalidatesTags: (_r, _e, { id }) => ['Products', { type: 'Product', id }],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({ url: `/products/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Products'],
    }),

    /* ------------------------------- Categories ------------------------------ */
    getCategories: builder.query<{ items: Category[] }, void>({
      query: () => '/categories',
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation<{ category: Category }, { name: string; description?: string | null; imageUrl?: string | null }>({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation<{ category: Category }, { id: string; name: string; description?: string | null; imageUrl?: string | null }>({
      query: ({ id, ...body }) => ({ url: `/categories/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Category'],
    }),

    /* --------------------------------- Orders -------------------------------- */
    getOrders: builder.query<Paginated<Order>, { status?: OrderStatus; page?: number } | void>({
      query: (args) => {
        const params = new URLSearchParams({ pageSize: '20' });
        if (args?.status) params.set('status', args.status);
        if (args?.page) params.set('page', String(args.page));
        return `/orders?${params.toString()}`;
      },
      providesTags: ['Orders'],
    }),
    updateOrderStatus: builder.mutation<{ order: Order }, { id: string; status: OrderStatus }>({
      query: ({ id, status }) => ({ url: `/orders/${id}/status`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['Orders'],
    }),

    /* -------------------------------- Customers ------------------------------ */
    getCustomers: builder.query<{ items: AdminCustomer[] }, void>({
      query: () => '/users',
      providesTags: ['Customers'],
    }),
  }),
});

export const {
  useLoginMutation,
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetOrdersQuery,
  useUpdateOrderStatusMutation,
  useGetCustomersQuery,
} = adminApi;
