import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthTokens, PublicUser } from '@mobcover/shared';
import type { RootState } from '../store';

export interface AuthState {
  user: PublicUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

const initialState: AuthState = { user: null, accessToken: null, refreshToken: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: PublicUser; tokens: AuthTokens }>) {
      state.user = action.payload.user;
      state.accessToken = action.payload.tokens.accessToken;
      state.refreshToken = action.payload.tokens.refreshToken;
    },
    setTokens(state, action: PayloadAction<AuthTokens>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
    },
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
    },
    hydrateAuth(_state, action: PayloadAction<AuthState>) {
      return action.payload;
    },
  },
});

export const { setCredentials, setTokens, logout, hydrateAuth } = authSlice.actions;
export default authSlice.reducer;

export const selectCurrentUser = (s: RootState) => s.auth.user;
export const selectIsAdmin = (s: RootState) => s.auth.user?.role === 'ADMIN' && Boolean(s.auth.accessToken);
