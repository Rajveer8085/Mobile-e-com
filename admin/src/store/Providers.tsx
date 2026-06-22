'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore } from './store';
import { hydrateAuth, type AuthState } from './slices/authSlice';

const AUTH_KEY = 'ckadmin_auth';

export default function Providers({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (storeRef.current === null) storeRef.current = makeStore();
  const store = storeRef.current;

  useEffect(() => {
    if (!store) return;
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (raw) store.dispatch(hydrateAuth(JSON.parse(raw) as AuthState));
    } catch {
      /* ignore */
    }

    let prev: AuthState | undefined;
    return store.subscribe(() => {
      const auth = store.getState().auth;
      if (auth !== prev) {
        prev = auth;
        localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
      }
    });
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
