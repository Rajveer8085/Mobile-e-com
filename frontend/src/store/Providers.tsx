'use client';

import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { makeStore, type AppStore } from './store';
import { hydrateCart, type CartState } from './slices/cartSlice';
import { hydrateWishlist, type WishlistState } from './slices/wishlistSlice';
import { AuthBootstrap } from './AuthBootstrap';

const CART_KEY = 'ck_cart';
const WISHLIST_KEY = 'ck_wishlist';

export default function Providers({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (storeRef.current === null) storeRef.current = makeStore();
  const store = storeRef.current;

  useEffect(() => {
    if (!store) return;

    // Cart + wishlist persist locally for guests and logged-in users alike.
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) store.dispatch(hydrateCart(JSON.parse(c) as CartState));
      const w = localStorage.getItem(WISHLIST_KEY);
      if (w) store.dispatch(hydrateWishlist(JSON.parse(w) as WishlistState));
    } catch {
      /* ignore */
    }

    let prevCart: CartState | undefined;
    let prevWishlist: WishlistState | undefined;
    return store.subscribe(() => {
      const state = store.getState();
      if (state.cart !== prevCart) {
        prevCart = state.cart;
        localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
      }
      if (state.wishlist !== prevWishlist) {
        prevWishlist = state.wishlist;
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist));
      }
    });
  }, [store]);

  return (
    <Provider store={store}>
      <AuthBootstrap />
      {children}
    </Provider>
  );
}
