import type {
  AddressInput,
  ChangePasswordInput,
  PublicUser,
  SavedAddress,
  UpdateProfileInput,
} from '@mobcover/shared';
import { apiSlice } from './apiSlice';

export const accountApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    updateProfile: builder.mutation<{ user: PublicUser }, UpdateProfileInput>({
      query: (body) => ({ url: '/auth/profile', method: 'PATCH', body }),
      invalidatesTags: ['Me'],
    }),
    changePassword: builder.mutation<{ message: string }, ChangePasswordInput>({
      query: (body) => ({ url: '/auth/change-password', method: 'POST', body }),
    }),

    getAddresses: builder.query<{ items: SavedAddress[] }, void>({
      query: () => '/addresses',
      providesTags: ['Addresses'],
    }),
    createAddress: builder.mutation<{ address: SavedAddress }, AddressInput>({
      query: (body) => ({ url: '/addresses', method: 'POST', body }),
      invalidatesTags: ['Addresses'],
    }),
    updateAddress: builder.mutation<{ address: SavedAddress }, { id: string; body: AddressInput }>({
      query: ({ id, body }) => ({ url: `/addresses/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Addresses'],
    }),
    deleteAddress: builder.mutation<void, string>({
      query: (id) => ({ url: `/addresses/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Addresses'],
    }),
    setDefaultAddress: builder.mutation<{ message: string }, string>({
      query: (id) => ({ url: `/addresses/${id}/default`, method: 'PATCH' }),
      invalidatesTags: ['Addresses'],
    }),
  }),
});

export const {
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useGetAddressesQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
} = accountApi;
