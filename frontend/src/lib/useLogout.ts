'use client';

import { useRouter } from 'next/navigation';
import { useAppDispatch } from '@/store/hooks';
import { useLogoutMutation } from '@/store/api/authApi';
import { clearUser } from '@/store/slices/authSlice';

/** Logs out: clears the server cookie, resets client state, then redirects. */
export function useLogout() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [logoutApi] = useLogoutMutation();

  return async (redirectTo = '/') => {
    try {
      await logoutApi().unwrap();
    } catch {
      /* ignore network errors on logout */
    }
    dispatch(clearUser());
    router.push(redirectTo);
  };
}
