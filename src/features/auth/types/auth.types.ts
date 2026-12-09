// src/features/auth/types/auth.types.ts
import type { RawApiUser, User } from "./user.types";

/* ============================
 * Login
 * ============================ */
export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthDataResponse {
  user: RawApiUser;
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt?: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt?: string;
}

/* ============================
 * Register
 * ============================ */
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface RegisterResponse {
  user: User;
  accessToken?: string;
  refreshToken?: string;
}

/* ============================
 * Refresh Token
 * ============================ */
export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  user?: RawApiUser;
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt?: string;
}

/* ============================
 * Logout
 * ============================ */
export interface LogoutRequest {
  refreshToken?: string;
}
