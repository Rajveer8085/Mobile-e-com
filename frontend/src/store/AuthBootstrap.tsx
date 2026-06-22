'use client';

import { useEffect } from 'react';
import { useGetMeQuery } from './api/authApi';
import { useAppDispatch } from './hooks';
import { clearUser, setUser } from './slices/authSlice';

/**
 * Runs once on mount: asks the API who we are (via the auth cookie) and syncs
 * the result into the auth slice. Rendered inside the Redux Provider.
 */
export function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const { data, isSuccess, isError } = useGetMeQuery();

  useEffect(() => {
    if (isSuccess && data) dispatch(setUser(data.user));
    else if (isError) dispatch(clearUser());
  }, [isSuccess, isError, data, dispatch]);

  return null;
}
