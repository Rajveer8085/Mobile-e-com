import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PublicUser } from '@mobcover/shared';
import type { RootState } from '../store';

/**
 * Auth state holds only the public user. Tokens live in httpOnly cookies set by
 * the API, so JS never touches them. On load we bootstrap from GET /auth/me.
 */
export interface AuthState {
  user: PublicUser | null;
  initialized: boolean;
}

const initialState: AuthState = { user: null, initialized: false };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<PublicUser>) {
      state.user = action.payload;
      state.initialized = true;
    },
    clearUser(state) {
      state.user = null;
      state.initialized = true;
    },
    setInitialized(state, action: PayloadAction<boolean>) {
      state.initialized = action.payload;
    },
  },
});

export const { setUser, clearUser, setInitialized } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectIsAuthenticated = (state: RootState) => Boolean(state.auth.user);
export const selectAuthInitialized = (state: RootState) => state.auth.initialized;
