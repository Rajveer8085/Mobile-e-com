import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { PUBLIC_API_URL } from '@/lib/env';
import { clearUser } from '../slices/authSlice';

// credentials: 'include' sends the httpOnly auth cookies with every request.
const rawBaseQuery = fetchBaseQuery({
  baseUrl: PUBLIC_API_URL,
  credentials: 'include',
});

/**
 * On a 401, try a single cookie-based refresh and retry the original request.
 * If refresh fails, clear the user (treated as logged out).
 */
const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const refresh = await rawBaseQuery({ url: '/auth/refresh', method: 'POST' }, api, extraOptions);
    if (refresh.data) {
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(clearUser());
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Cart', 'Orders', 'Me', 'Addresses'],
  endpoints: () => ({}),
});
