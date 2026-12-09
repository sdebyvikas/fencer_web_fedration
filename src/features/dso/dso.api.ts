// src/features/dso/dso.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import type { DsoProfile, UpdateDsoProfileRequest } from "./dso.types";

export const dsoApi = {
  // 1. Get My DSO Record (GET /dso/me)
  getMe() {
    return apiClient.get<ApiResponse<DsoProfile>>(
      API_ENDPOINTS.DSO_PORTAL.ME
    );
  },

  // 2. Update My DSO Record (PATCH /dso/me)
  updateMe(data: UpdateDsoProfileRequest) {
    return apiClient.patch<ApiResponse<DsoProfile>>(
      API_ENDPOINTS.DSO_PORTAL.ME,
      data
    );
  },
};
