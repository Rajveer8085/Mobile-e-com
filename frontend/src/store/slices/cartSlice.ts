import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '@mobcover/shared';
import type { RootState } from '../store';

export interface LocalCartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: LocalCartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<{ product: Product; quantity?: number }>) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      const max = product.stock;
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, max);
        existing.product = product; // refresh snapshot (price/stock)
      } else {
        state.items.push({ product, quantity: Math.min(quantity, max) });
      }
    },
    setQuantity(state, action: PayloadAction<{ productId: string; quantity: number }>) {
      const item = state.items.find((i) => i.product.id === action.payload.productId);
      if (!item) return;
      const qty = Math.min(action.payload.quantity, item.product.stock);
      if (qty <= 0) {
        state.items = state.items.filter((i) => i.product.id !== action.payload.productId);
      } else {
        item.quantity = qty;
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    hydrateCart(_state, action: PayloadAction<CartState>) {
      return action.payload;
    },
  },
});

export const { addToCart, setQuantity, removeFromCart, clearCart, hydrateCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartSubtotal = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
