import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@mobcover/shared';
import type { RootState } from '../store';

export interface WishlistState {
  items: Product[];
}

const initialState: WishlistState = { items: [] };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<Product>) {
      const exists = state.items.find((p) => p.id === action.payload.id);
      state.items = exists
        ? state.items.filter((p) => p.id !== action.payload.id)
        : [action.payload, ...state.items];
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    clearWishlist(state) {
      state.items = [];
    },
    hydrateWishlist(_state, action: PayloadAction<WishlistState>) {
      return action.payload;
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist, hydrateWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;

export const selectWishlist = (state: RootState) => state.wishlist.items;
export const selectWishlistCount = (state: RootState) => state.wishlist.items.length;
