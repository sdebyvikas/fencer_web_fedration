// src/features/auth/services/auth.service.ts
import { authSession } from "@/lib/auth/auth-session";
import { authApi } from "../api/auth.api";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "../types/auth.types";
import { normalizeUser, type User } from "../types/user.types";
import { logout } from "../utils/logout";
import { useAuthStore } from "../store/auth.store";

export const authService = {
  /**
   * Real Backend API login (all roles: ADMIN, FEDERATION, STATE, DSO, CLUB, SCHOOL, PLAYER)
   */
  async login(data: LoginRequest): Promise<LoginResponse> {
    const trimmedEmail = data.email.trim();

    const response = await authApi.login({
      email: trimmedEmail,
      password: data.password,
    });

    const {
      accessToken,
      refreshToken,
      user: rawUser,
      refreshTokenExpiresAt,
    } = response.data;

    // Save real tokens in session
    authSession.setTokens(accessToken, refreshToken);

    // Normalize backend user format (e.g. role "ADMIN" -> "SUPER_ADMIN", "DSO" -> "DSO_ADMIN", etc.)
    const normalizedUser = normalizeUser(rawUser);

    // Update global auth store
    useAuthStore.getState().login(normalizedUser);

    return {
      accessToken,
      refreshToken,
      refreshTokenExpiresAt,
      user: normalizedUser,
    };
  },

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await authApi.register(data);
    const { accessToken, refreshToken, user: rawUser } = response.data;

    if (accessToken && refreshToken) {
      authSession.setTokens(accessToken, refreshToken);
    }

    const normalizedUser = normalizeUser(rawUser);
    useAuthStore.getState().login(normalizedUser);

    return {
      user: normalizedUser,
      accessToken,
      refreshToken,
    };
  },

  async refreshToken(): Promise<string> {
    const storedRefreshToken = authSession.getRefreshToken();
    if (!storedRefreshToken) {
      throw new Error("No refresh token available");
    }

    try {
      const response = await authApi.refreshToken(storedRefreshToken);
      const { accessToken, refreshToken, user: rawUser } = response.data;

      authSession.setTokens(accessToken, refreshToken);

      if (rawUser) {
        const normalizedUser = normalizeUser(rawUser);
        useAuthStore.getState().setUser(normalizedUser);
      }

      return accessToken;
    } catch (err) {
      throw err;
    }
  },

  async logout(): Promise<void> {
    const storedRefreshToken = authSession.getRefreshToken();
    try {
      if (storedRefreshToken) {
        await authApi.logout(storedRefreshToken);
      }
    } catch {
      // Ignore API logout errors and continue local logout
    } finally {
      logout();
    }
  },

  async getMe(): Promise<User> {
    const token = authSession.getAccessToken();
    if (!token) {
      const currentUser = useAuthStore.getState().user;
      if (currentUser) return currentUser;
      throw new Error("No access token available");
    }

    try {
      const response = await authApi.getMe();
      const normalizedUser = normalizeUser(response.data);
      useAuthStore.getState().setUser(normalizedUser);
      return normalizedUser;
    } catch (err) {
      const currentUser = useAuthStore.getState().user;
      if (currentUser) {
        return currentUser;
      }
      throw err;
    }
  },
};