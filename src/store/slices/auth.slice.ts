// src/store/slices/auth.slice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@/features/auth/types/user.types";
import { DEMO_USERS } from "@/features/auth/constants/demo-users";

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    switchDemoUser: (state, action: PayloadAction<string>) => {
      const found = DEMO_USERS.find((u) => u.id === action.payload);
      if (found) {
        state.user = found;
        state.isAuthenticated = true;
      }
    },
  },
});

export const { setUser, login, logout, switchDemoUser } = authSlice.actions;
export default authSlice.reducer;
