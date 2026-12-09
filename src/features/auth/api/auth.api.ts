// src/features/auth/api/auth.api.ts
import { ApiResponse } from "@/types/api";
import type {
  LoginRequest,
  AuthDataResponse,
  RefreshTokenResponse,
  RegisterRequest,
} from "../types/auth.types";
import { API_ENDPOINTS, apiClient } from "@/lib/api";
import type { RawApiUser } from "../types/user.types";

export const authApi = {
  login(data: LoginRequest) {
    return apiClient.post<ApiResponse<AuthDataResponse>>(
      API_ENDPOINTS.AUTH.LOGIN,
      data
    );
  },

  register(data: RegisterRequest) {
    return apiClient.post<ApiResponse<AuthDataResponse>>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );
  },

  refreshToken(refreshToken: string) {
    return apiClient.post<ApiResponse<RefreshTokenResponse>>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refreshToken }
    );
  },

  logout(refreshToken?: string) {
    return apiClient.post<ApiResponse<null>>(
      API_ENDPOINTS.AUTH.LOGOUT,
      refreshToken ? { refreshToken } : undefined
    );
  },

  getMe() {
    return apiClient.get<ApiResponse<RawApiUser>>(
      API_ENDPOINTS.AUTH.ME
    );
  },
};