import type {
  AuthResponse,
  LoginInput,
  PublicUser,
  RegisterInput,
  RegisterResponse,
  ResendVerificationInput,
  VerifyEmailInput,
} from '@mobcover/shared';
import { apiSlice } from './apiSlice';

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<RegisterResponse, RegisterInput>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
    }),
    login: builder.mutation<AuthResponse, LoginInput>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      invalidatesTags: ['Me', 'Cart'],
    }),
    verifyEmail: builder.mutation<AuthResponse, VerifyEmailInput>({
      query: (body) => ({ url: '/auth/verify-email', method: 'POST', body }),
      invalidatesTags: ['Me'],
    }),
    resendVerification: builder.mutation<{ message: string; verifyUrl?: string }, ResendVerificationInput>({
      query: (body) => ({ url: '/auth/resend-verification', method: 'POST', body }),
    }),
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      invalidatesTags: ['Me', 'Cart', 'Orders'],
    }),
    getMe: builder.query<{ user: PublicUser }, void>({
      query: () => '/auth/me',
      providesTags: ['Me'],
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useLogoutMutation,
  useGetMeQuery,
} = authApi;
